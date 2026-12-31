import { Injectable } from "@nestjs/common";
import type { BulkIdsDto, BulkVisibilityDto } from "@/shared/dto";
import { assertAllFound } from "@/shared/errors";
import { assertLocalizedFilled } from "@/shared/i18n";
import { toCursorPage, toPrismaPage } from "@/shared/pagination";
import type { CreateLabelDto } from "./dto/create-label.dto";
import type { LabelListQuery } from "./dto/label-list-query.dto";
import type { UpdateLabelDto } from "./dto/update-label.dto";
import { LabelError } from "./label.errors";
import { LabelRepository } from "./label.repository";

@Injectable()
export class LabelService {
  constructor(private readonly labelRepository: LabelRepository) {}

  async list(query: LabelListQuery) {
    const { search, isEnabled, sortBy, sortOrder, locale } = query;
    const [labels, total] = await this.labelRepository.findPage(
      { search, isEnabled },
      { sortBy, sortOrder, locale },
      toPrismaPage(query),
    );
    return toCursorPage(labels, total, query);
  }

  listOptions() {
    return this.labelRepository.findOptions();
  }

  async getMetrics() {
    const { total, visible, hidden } = await this.labelRepository.countMetrics();
    return { total, status: { visible, hidden } };
  }

  async getById(id: string) {
    const label = await this.labelRepository.findById(id);
    if (!label) throw LabelError.notFound();
    return label;
  }

  async create(dto: CreateLabelDto) {
    assertLocalizedFilled(dto, "name");
    const position = dto.position ?? (await this.labelRepository.getNextPosition());

    return this.labelRepository.create({ ...dto, position });
  }

  async update(id: string, dto: UpdateLabelDto) {
    const label = await this.getById(id);
    assertLocalizedFilled({ ...label, ...dto }, "name");

    return this.labelRepository.update(id, dto);
  }

  bulkUpdate({ ids, isEnabled }: BulkVisibilityDto) {
    return this.labelRepository.transaction(async (client) => {
      assertAllFound(ids, await this.labelRepository.findIds(ids, client), LabelError.notFound);
      const { count } = await this.labelRepository.updateMany(ids, { isEnabled }, client);
      return { count };
    });
  }

  bulkDelete({ ids }: BulkIdsDto) {
    return this.labelRepository.transaction(async (client) => {
      assertAllFound(ids, await this.labelRepository.findIds(ids, client), LabelError.notFound);
      const { count } = await this.labelRepository.deleteMany(ids, client);
      return { count };
    });
  }
}

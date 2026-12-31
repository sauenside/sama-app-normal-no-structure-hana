import { Injectable } from "@nestjs/common";
import { PictureService } from "@/modules/picture";
import type { BulkIdsDto, BulkVisibilityDto } from "@/shared/dto";
import { assertAllFound } from "@/shared/errors";
import { assertLocalizedFilled } from "@/shared/i18n";
import { resolveMedia } from "@/shared/media";
import { toCursorPage, toPrismaPage } from "@/shared/pagination";
import { ComponentError } from "./component.errors";
import { toComponentOption, toSecretComponent, type ComponentRow } from "./component.mapper";
import { ComponentRepository } from "./component.repository";
import type { ComponentListQuery } from "./dto/component-list-query.dto";
import type { CreateComponentDto } from "./dto/create-component.dto";
import type { UpdateComponentDto } from "./dto/update-component.dto";

@Injectable()
export class ComponentService {
  constructor(
    private readonly componentRepository: ComponentRepository,
    private readonly pictureService: PictureService,
  ) {}

  async list(query: ComponentListQuery) {
    const { search, isEnabled, isAllergen, sortBy, sortOrder, locale } = query;
    const [rows, total] = await this.componentRepository.findPage(
      { search, isEnabled, isAllergen },
      { sortBy, sortOrder, locale },
      toPrismaPage(query),
    );
    return toCursorPage(rows.map((row) => this.toSecret(row)), total, query);
  }

  async listOptions() {
    const components = await this.componentRepository.findOptions();
    return components.map((component) => toComponentOption(component, this.pictureService.toView));
  }

  async getMetrics() {
    const { total, visible, hidden, allergens } = await this.componentRepository.countMetrics();
    return { total, status: { visible, hidden }, allergens };
  }

  async getById(id: string) {
    return this.toSecret(await this.getExisting(id));
  }

  // Проверки идут параллельно и без транзакции: база далеко, по очереди они заняли бы несколько секунд.
  // Картинку на случай одновременных изменений защищает ограничение самой базы
  async create(dto: CreateComponentDto) {
    const media = resolveMedia(dto);

    const [position] = await Promise.all([
      dto.position ?? this.componentRepository.getNextPosition(),
      media.pictureId && this.pictureService.assertReady(media.pictureId, "pictureId"),
    ]);
    assertLocalizedFilled(dto, "name");

    return this.toSecret(await this.componentRepository.create({ ...dto, ...media, position }));
  }

  async update(id: string, dto: UpdateComponentDto) {
    const [component] = await Promise.all([
      this.getExisting(id),
      dto.pictureId && this.pictureService.assertReady(dto.pictureId, "pictureId"),
    ]);
    assertLocalizedFilled({ ...component, ...dto }, "name");

    return this.toSecret(await this.componentRepository.update(id, { ...dto, ...resolveMedia(dto, component) }));
  }

  bulkUpdate({ ids, isEnabled }: BulkVisibilityDto) {
    return this.componentRepository.transaction(async (client) => {
      assertAllFound(ids, await this.componentRepository.findIds(ids, client), ComponentError.notFound);
      const { count } = await this.componentRepository.updateMany(ids, { isEnabled }, client);
      return { count };
    });
  }

  // Используемый компонент не удаляем: вместе с ним у продукта молча пропало бы предупреждение об аллергене
  bulkDelete({ ids }: BulkIdsDto) {
    return this.componentRepository.transaction(async (client) => {
      const components = await this.componentRepository.findManyWithUsage(ids, client);
      assertAllFound(ids, components, ComponentError.notFound);

      const usedIds = components
        .filter(({ _count }) => _count.modifierOptions > 0 || _count.products > 0)
        .map(({ id }) => id);
      if (usedIds.length > 0) throw ComponentError.inUse(usedIds);

      const { count } = await this.componentRepository.deleteMany(ids, client);
      return { count };
    });
  }

  private toSecret(component: ComponentRow) {
    return toSecretComponent(component, this.pictureService.toView);
  }

  private async getExisting(id: string) {
    const component = await this.componentRepository.findById(id);
    if (!component) throw ComponentError.notFound();
    return component;
  }
}

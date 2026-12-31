import { Injectable } from "@nestjs/common";
import type { BulkFlagsDto, BulkIdsDto } from "@/shared/dto";
import { assertAllFound, assertOwnItems } from "@/shared/errors";
import { assertItemsLocalizedFilled, assertLocalizedFilled, hasRepeatedLocalized } from "@/shared/i18n";
import { toCursorPage, toPrismaPage } from "@/shared/pagination";
import type { CreateModifierDto } from "./dto/create-modifier.dto";
import type { ModifierListQuery } from "./dto/modifier-list-query.dto";
import type { UpdateModifierDto } from "./dto/update-modifier.dto";
import { ModifierError } from "./modifier.errors";
import { toModifierListItem } from "./modifier.mapper";
import { ModifierRepository } from "./modifier.repository";

@Injectable()
export class ModifierService {
  constructor(private readonly modifierRepository: ModifierRepository) {}

  async list(query: ModifierListQuery) {
    const { search, isActive, isEnabled, isRequired, sortBy, sortOrder, locale } = query;
    const [rows, total] = await this.modifierRepository.findPage(
      { search, isActive, isEnabled, isRequired },
      { sortBy, sortOrder, locale },
      toPrismaPage(query),
    );
    return toCursorPage(rows.map(toModifierListItem), total, query);
  }

  listOptions() {
    return this.modifierRepository.findOptions();
  }

  async getMetrics() {
    const { total, available, unavailable, hidden, required, optional } = await this.modifierRepository.countMetrics();
    return { total, status: { available, unavailable, hidden }, selection: { required, optional } };
  }

  getById(id: string) {
    return this.getExisting(id);
  }

  async create({ options, maxSelect = 1, ...dto }: CreateModifierDto) {
    await this.assertComponentsExist(options);
    assertLocalizedFilled(dto, "name");
    assertItemsLocalizedFilled(options, "options", "name");
    if (hasRepeatedLocalized(options, "name")) throw ModifierError.repeatedOptionName();
    this.assertDefaultsFit(options, maxSelect);

    return this.modifierRepository.transaction(async (client) =>
      this.modifierRepository.create(
        { ...dto, maxSelect, position: dto.position ?? (await this.modifierRepository.getNextPosition(client)) },
        options,
        client,
      ),
    );
  }

  async update(id: string, { options, ...dto }: UpdateModifierDto) {
    const [modifier] = await Promise.all([
      this.getExisting(id),
      options && this.assertComponentsExist(options),
    ]);

    assertLocalizedFilled({ ...modifier, ...dto }, "name");
    this.assertDefaultsFit(
      options ?? modifier.options,
      dto.maxSelect === undefined ? modifier.maxSelect : dto.maxSelect,
    );

    if (options) {
      assertItemsLocalizedFilled(options, "options", "name");
      if (hasRepeatedLocalized(options, "name")) throw ModifierError.repeatedOptionName();
      assertOwnItems(options, modifier.options, "options");
    }

    return this.modifierRepository.update(id, dto, options);
  }

  bulkUpdate({ ids, isActive, isEnabled }: BulkFlagsDto) {
    return this.modifierRepository.transaction(async (client) => {
      assertAllFound(ids, await this.modifierRepository.findIds(ids, client), ModifierError.notFound);
      const { count } = await this.modifierRepository.updateMany(ids, { isActive, isEnabled }, client);
      return { count };
    });
  }

  bulkDelete({ ids }: BulkIdsDto) {
    return this.modifierRepository.transaction(async (client) => {
      const modifiers = await this.modifierRepository.findManyWithUsage(ids, client);
      assertAllFound(ids, modifiers, ModifierError.notFound);

      const usedIds = modifiers.filter(({ _count }) => _count.products > 0).map(({ id }) => id);
      if (usedIds.length > 0) throw ModifierError.inUse(usedIds);

      const { count } = await this.modifierRepository.deleteMany(ids, client);
      return { count };
    });
  }

  private async getExisting(id: string) {
    const modifier = await this.modifierRepository.findById(id);
    if (!modifier) throw ModifierError.notFound();
    return modifier;
  }

  private async assertComponentsExist(options: { componentId: string | null }[]) {
    const ids = [...new Set(options.flatMap(({ componentId }) => componentId ?? []))];
    if (ids.length === 0) return;
    if ((await this.modifierRepository.countComponents(ids)) < ids.length) throw ModifierError.componentNotFound();
  }

  // Сразу выбранных вариантов не больше, чем покупателю можно выбрать
  private assertDefaultsFit(options: { isDefault: boolean }[], maxSelect: number | null) {
    const defaultsCount = options.filter((option) => option.isDefault).length;
    if (maxSelect !== null && defaultsCount > maxSelect) throw ModifierError.tooManyDefaults();
  }
}

import { Injectable } from "@nestjs/common";
import { PictureService } from "@/modules/picture";
import { SettingsService } from "@/modules/settings";
import { DiscountType } from "@/shared/database";
import type { BulkFlagsDto, BulkIdsDto } from "@/shared/dto";
import { assertAllFound } from "@/shared/errors";
import { assertLocalizedFilled, type Locale } from "@/shared/i18n";
import { toCursorPage, toPrismaPage } from "@/shared/pagination";
import type { CreatePromotionDto } from "./dto/create-promotion.dto";
import type { PromotionListQuery } from "./dto/promotion-list-query.dto";
import type { UpdatePromotionDto } from "./dto/update-promotion.dto";
import { PromotionError } from "./promotion.errors";
import { toClientPromotion, toSecretPromotion, toSecretPromotionDetail, type PromotionDetail } from "./promotion.mapper";
import type { PromotionPeriod } from "./promotion.phase";
import { PromotionRepository } from "./promotion.repository";
import { resolveDiscount } from "./resolve-discount";

// Форма присылает продукты при каждом сохранении; тот же набор записи не требует
const isSameSet = (changed: string[], saved: string[]) => {
  const savedIds = new Set(saved);
  return changed.length === saved.length && changed.every((id) => savedIds.has(id));
};

@Injectable()
export class PromotionService {
  constructor(
    private readonly promotionRepository: PromotionRepository,
    private readonly pictureService: PictureService,
    private readonly settingsService: SettingsService,
  ) {}

  async list(query: PromotionListQuery) {
    const { search, isActive, isEnabled, phase, discountType, sortBy, sortOrder, locale } = query;
    const now = new Date();
    const [rows, total] = await this.promotionRepository.findPage(
      { search, isActive, isEnabled, phase, discountType },
      { sortBy, sortOrder, locale },
      toPrismaPage(query),
      now,
    );
    return toCursorPage(rows.map((row) => toSecretPromotion(row, this.pictureService.toView, now)), total, query);
  }

  async getMetrics() {
    const { total, available, unavailable, hidden, scheduled, running, ended } =
      await this.promotionRepository.countMetrics(new Date());
    return { total, status: { available, unavailable, hidden }, phase: { scheduled, running, ended } };
  }

  async getById(id: string) {
    return this.toSecret(await this.getExisting(id));
  }

  // Проверки идут параллельно и без транзакции: база далеко, по очереди они заняли бы несколько секунд.
  // Адрес и картинку на случай одновременных изменений защищают ограничения самой базы
  async create({ productIds = [], ...dto }: CreatePromotionDto) {
    const discount = resolveDiscount({
      discountType: dto.discountType ?? DiscountType.NONE,
      discountValue: dto.discountValue ?? null,
    });
    this.assertPeriod({ startsAt: dto.startsAt ?? null, endsAt: dto.endsAt ?? null });

    const [position] = await Promise.all([
      dto.position ?? this.promotionRepository.getNextPosition(),
      this.assertSlugAvailable(dto.slug),
      dto.pictureId && this.pictureService.assertReady(dto.pictureId, "pictureId"),
      this.assertProductsExist(productIds),
    ]);
    assertLocalizedFilled(dto, "name");

    return this.toSecret(await this.promotionRepository.create({ ...dto, ...discount, position }, productIds));
  }

  async update(id: string, { productIds, ...dto }: UpdatePromotionDto) {
    const [promotion] = await Promise.all([
      this.getExisting(id),
      dto.slug !== undefined && this.assertSlugAvailable(dto.slug, id),
      dto.pictureId && this.pictureService.assertReady(dto.pictureId, "pictureId"),
      productIds && this.assertProductsExist(productIds),
    ]);
    assertLocalizedFilled({ ...promotion, ...dto }, "name");

    const discount = resolveDiscount({
      discountType: dto.discountType ?? promotion.discountType,
      discountValue: dto.discountValue === undefined ? promotion.discountValue : dto.discountValue,
    });
    this.assertPeriod({
      startsAt: dto.startsAt === undefined ? promotion.startsAt : dto.startsAt,
      endsAt: dto.endsAt === undefined ? promotion.endsAt : dto.endsAt,
    });

    const savedProductIds = promotion.products.map(({ product }) => product.id);
    const changedProductIds = productIds && !isSameSet(productIds, savedProductIds) ? productIds : undefined;
    return this.toSecret(await this.promotionRepository.update(id, { ...dto, ...discount }, changedProductIds));
  }

  bulkUpdate({ ids, isActive, isEnabled }: BulkFlagsDto) {
    return this.promotionRepository.transaction(async (client) => {
      assertAllFound(ids, await this.promotionRepository.findIds(ids, client), PromotionError.notFound);
      const { count } = await this.promotionRepository.updateMany(ids, { isActive, isEnabled }, client);
      return { count };
    });
  }

  bulkDelete({ ids }: BulkIdsDto) {
    return this.promotionRepository.transaction(async (client) => {
      assertAllFound(ids, await this.promotionRepository.findIds(ids, client), PromotionError.notFound);
      const { count } = await this.promotionRepository.deleteMany(ids, client);
      return { count };
    });
  }

  async listVisible(requested?: Locale) {
    const [locale, promotions] = await Promise.all([
      this.settingsService.resolveLocale(requested),
      this.promotionRepository.findVisible(new Date()),
    ]);
    return promotions.map((promotion) => toClientPromotion(promotion, locale, this.pictureService.toView));
  }

  async getVisibleByKey(key: string, requested?: Locale) {
    const [locale, promotion] = await Promise.all([
      this.settingsService.resolveLocale(requested),
      this.promotionRepository.findVisibleByKey(key, new Date()),
    ]);
    if (!promotion) throw PromotionError.notFound();
    return toClientPromotion(promotion, locale, this.pictureService.toView);
  }

  private toSecret(promotion: PromotionDetail) {
    return toSecretPromotionDetail(promotion, this.pictureService.toView, new Date());
  }

  private async getExisting(id: string) {
    const promotion = await this.promotionRepository.findById(id);
    if (!promotion) throw PromotionError.notFound();
    return promotion;
  }

  private async assertSlugAvailable(slug: string, exceptId?: string) {
    if (await this.promotionRepository.existsBySlug(slug, exceptId)) throw PromotionError.slugTaken();
  }

  private async assertProductsExist(ids: string[]) {
    if (ids.length === 0) return;
    if ((await this.promotionRepository.countProducts(ids)) < ids.length) throw PromotionError.productNotFound();
  }

  private assertPeriod({ startsAt, endsAt }: PromotionPeriod) {
    if (startsAt && endsAt && endsAt <= startsAt) throw PromotionError.endsBeforeStart();
  }
}

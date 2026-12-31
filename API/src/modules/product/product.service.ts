import { Injectable } from "@nestjs/common";
import { PictureService } from "@/modules/picture";
import { SettingsService } from "@/modules/settings";
import type { Product } from "@/shared/database";
import type { BulkFlagsDto, BulkIdsDto } from "@/shared/dto";
import { assertAllFound, assertOwnItems } from "@/shared/errors";
import { assertLocalizedFilled, type Locale } from "@/shared/i18n";
import { toCursorPage, toPrismaPage } from "@/shared/pagination";
import { toStoreMinute } from "@/shared/time";
import { toClientProduct, toClientProductListItem } from "./client-product.mapper";
import type { CreateProductDto } from "./dto/create-product.dto";
import type { ProductListQuery } from "./dto/product-list-query.dto";
import type { UpdateProductDto } from "./dto/update-product.dto";
import type { VisibleProductQuery } from "./dto/visible-product-query.dto";
import { ProductError } from "./product.errors";
import { assertHoursFit } from "./product.hours";
import { toProductListItem, toSecretProduct } from "./product.mapper";
import {
  completeGallery,
  NO_RELATIONS,
  splitRelations,
  toAttributeIds,
  toRelations,
  type ProductRelations,
} from "./product.relations";
import { ProductRepository, type ProductDetail } from "./product.repository";
import {
  assertAttributesFit,
  assertBundleGroupsNamed,
  assertCategoryFits,
  assertReplacementsFit,
  assertSkusFree,
  assertTypeFits,
  assertVariantPicturesFit,
  assertVariantsFit,
  resolveCardLabelId,
  resolveEmoji,
  toSkus,
} from "./product.rules";

// Продукт, каким он станет после записи
type ProductDraft = ProductRelations &
  Pick<CreateProductDto, "categoryId" | "sku"> &
  Partial<Pick<Product, "type" | "availableFrom" | "availableUntil">>;

@Injectable()
export class ProductService {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly pictureService: PictureService,
    private readonly settingsService: SettingsService,
  ) {}

  async list(query: ProductListQuery) {
    const { search, categoryId, isActive, isEnabled, sortBy, sortOrder, locale } = query;
    const [rows, total] = await this.productRepository.findPage(
      { search, categoryId, isActive, isEnabled },
      { sortBy, sortOrder, locale },
      toPrismaPage(query),
      new Date(),
    );
    const items = rows.map((row) => toProductListItem(row, this.pictureService.toView));
    return toCursorPage(items, total, query);
  }

  async getMetrics() {
    const { total, available, unavailable, hidden, withoutPrice } = await this.productRepository.countMetrics();
    return { total, status: { available, unavailable, hidden }, withoutPrice };
  }

  async getById(id: string) {
    return this.toSecret(await this.getExisting(id));
  }

  // Проверки идут параллельно и без транзакции: база далеко, по очереди они заняли бы несколько секунд.
  // Связи на случай одновременных изменений защищают ограничения самой базы
  async create(dto: CreateProductDto) {
    const { fields, relations } = splitRelations(dto);
    const draft = { ...fields, ...NO_RELATIONS, ...relations };
    const emoji = resolveEmoji(draft);
    const cardLabelId = resolveCardLabelId(draft);

    const [position] = await Promise.all([
      dto.position ?? this.productRepository.getNextPosition(),
      this.assertFits(draft, dto),
    ]);
    assertLocalizedFilled(fields, "name");
    assertBundleGroupsNamed(draft.bundleGroups);

    return this.toSecret(await this.productRepository.create({ ...fields, emoji, cardLabelId, position }, draft));
  }

  async update(id: string, dto: UpdateProductDto) {
    const product = await this.getExisting(id);

    const { fields, relations: sentRelations } = splitRelations(dto);
    const savedRelations = toRelations(product);
    const relations = completeGallery(sentRelations, savedRelations);
    const draft = { ...product, ...fields, ...savedRelations, ...relations };
    const emoji = resolveEmoji(draft);
    const cardLabelId = resolveCardLabelId(draft);

    assertLocalizedFilled(draft, "name");
    assertBundleGroupsNamed(draft.bundleGroups);
    assertOwnItems(draft.variants, product.variants, "variants");
    assertOwnItems(draft.bundleGroups, product.bundleGroups, "bundleGroups");
    if (draft.recommendationIds.includes(id)) throw ProductError.referenceNotFound("recommendationIds");
    if (draft.variants.length > 0 && product.bundleOptions.length > 0) throw ProductError.variantsInBundle();
    await this.assertFits(draft, { ...fields, ...relations }, product);

    return this.toSecret(await this.productRepository.update(id, { ...fields, emoji, cardLabelId }, relations));
  }

  bulkUpdate({ ids, isActive, isEnabled }: BulkFlagsDto) {
    return this.productRepository.transaction(async (client) => {
      assertAllFound(ids, await this.productRepository.findIds(ids, client), ProductError.notFound);
      const { count } = await this.productRepository.updateMany(ids, { isActive, isEnabled }, client);
      return { count };
    });
  }

  // Продукт из набора не удаляем, пока он там; вместе с самим набором можно
  bulkDelete({ ids }: BulkIdsDto) {
    return this.productRepository.transaction(async (client) => {
      const products = await this.productRepository.findManyWithBundles(ids, client);
      assertAllFound(ids, products, ProductError.notFound);

      const usedIds = products
        .filter(({ bundleOptions }) => bundleOptions.some(({ group }) => !ids.includes(group.bundleId)))
        .map(({ id }) => id);
      if (usedIds.length > 0) throw ProductError.inUse(usedIds);

      const { count } = await this.productRepository.deleteMany(ids, client);
      return { count };
    });
  }

  async listVisible(query: VisibleProductQuery) {
    const { locale: requested, search, categoryId, promotionId, sortBy, sortOrder } = query;
    const now = new Date();
    const [storefront, [rows, total]] = await Promise.all([
      this.getStorefront(now, requested),
      this.productRepository.findVisiblePage(
        { search, categoryId, promotionId },
        { sortBy, sortOrder, locale: requested },
        toPrismaPage(query),
        now,
      ),
    ]);
    const items = rows.map((row) => toClientProductListItem(row, storefront));
    return toCursorPage(items, total, query);
  }

  async getVisibleByKey(key: string, requested?: Locale) {
    const now = new Date();
    const [storefront, product] = await Promise.all([
      this.getStorefront(now, requested),
      this.productRepository.findVisibleByKey(key, now),
    ]);
    if (!product) throw ProductError.notFound();
    return toClientProduct(product, storefront);
  }

  private async getStorefront(now: Date, requested?: Locale) {
    const { locale, timeZone } = await this.settingsService.getStorefront(requested);
    return { locale, minute: toStoreMinute(now, timeZone), toPicture: this.pictureService.toView };
  }

  private toSecret(product: ProductDetail) {
    return toSecretProduct(product, this.pictureService.toView);
  }

  private async getExisting(id: string) {
    const product = await this.productRepository.findById(id);
    if (!product) throw ProductError.notFound();
    return product;
  }

  // Правила смотрят на продукт целиком, а в базе ищется только изменённое: правка одной цены не перепроверяет связи
  private async assertFits(draft: ProductDraft, changed: UpdateProductDto, saved?: ProductDetail) {
    assertTypeFits(draft);
    assertHoursFit(draft);
    assertVariantPicturesFit(draft);
    assertReplacementsFit(draft);

    const { categoryId, slug, sku, attributes, variants } = changed;
    const { pictureIds = [], components = [], modifiers = [], labelIds = [] } = changed;
    const { recommendationIds = [], bundleGroups = [] } = changed;
    // Один продукт может быть на нескольких местах: два пончика на выбор
    const bundledIds = [...new Set(bundleGroups.flatMap(({ options }) => options.map(({ productId }) => productId)))];

    const [references, allowedAttributes] = await Promise.all([
      this.productRepository.findReferences({
        productId: saved?.id,
        categoryId,
        slug,
        skus: sku || variants ? toSkus(draft) : [],
        pictureIds,
        componentIds: components.map(({ componentId }) => componentId),
        modifierIds: modifiers.map(({ modifierId }) => modifierId),
        labelIds,
        recommendationIds,
        bundledIds,
      }),
      categoryId || attributes || variants ? this.findAllowedAttributes(draft, saved) : null,
    ]);

    if (categoryId && !references.hasCategory) throw ProductError.referenceNotFound("categoryId");
    if (references.picturesCount < pictureIds.length) throw ProductError.referenceNotFound("pictureIds");
    if (references.componentsCount < components.length) throw ProductError.referenceNotFound("components");
    if (references.modifiersCount < modifiers.length) throw ProductError.referenceNotFound("modifiers");
    if (references.labelsCount < labelIds.length) throw ProductError.referenceNotFound("labelIds");
    if (references.recommendationsCount < recommendationIds.length) {
      throw ProductError.referenceNotFound("recommendationIds");
    }
    if (references.bundledCount < bundledIds.length) throw ProductError.referenceNotFound("bundleGroups");
    if (references.isSlugTaken) throw ProductError.slugTaken();
    assertSkusFree(draft, references.takenSkus);

    if (!allowedAttributes) return;
    // Атрибуты в запросе не прислали, значит, не подошла сама категория
    if (saved && !attributes && !variants) assertCategoryFits(toAttributeIds(saved), allowedAttributes);
    assertAttributesFit(draft.attributes, allowedAttributes);
    assertVariantsFit(draft, allowedAttributes);
  }

  // Уже сохранённые атрибуты остаются доступны, пока у продукта та же категория
  private findAllowedAttributes(draft: ProductDraft, saved?: ProductDetail) {
    const savedIds = saved?.categoryId === draft.categoryId ? toAttributeIds(saved) : [];
    const valueIds = [...draft.attributes, ...draft.variants].flatMap((item) => item.valueIds);
    return this.productRepository.findAllowedAttributes(draft.categoryId, savedIds, valueIds);
  }
}

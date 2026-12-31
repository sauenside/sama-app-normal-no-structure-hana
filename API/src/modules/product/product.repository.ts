import { Injectable } from "@nestjs/common";
import { nanoid } from "nanoid";
import { toCategoryWhere } from "@/modules/attribute";
import { VISIBLE_CATEGORY } from "@/modules/category";
import { PICTURE_REF } from "@/modules/picture";
import { toRunningPromotionWhere, toVisiblePromotionWhere } from "@/modules/promotion";
import {
  containsAny,
  PictureStatus,
  POSITION_ASC,
  Prisma,
  PrismaService,
  ProductType,
  toNextPosition,
  type DatabaseClient,
} from "@/shared/database";
import { localizedFields, orderByLocalized, type Locale } from "@/shared/i18n";
import { toStableOrderBy } from "@/shared/pagination";
import type { ProductSortField } from "./dto/product-list-query.dto";
import { PRODUCT_REF } from "./product.ref";
import { toRelationRows, type ProductRelations, type RelationRows } from "./product.relations";

const SEARCH_FIELDS = [...localizedFields("name"), "slug", "sku"] as const;

export type ProductFilter = {
  search?: string;
  categoryId?: string;
  isActive?: boolean;
  isEnabled?: boolean;
};

export type ProductSort = {
  sortBy: ProductSortField;
  sortOrder: Prisma.SortOrder;
  // Язык названий, по которым сортируют
  locale?: Locale;
};

type ProductPage = {
  skip: number;
  take: number;
};

export type VisibleProductFilter = {
  search?: string;
  categoryId?: string;
  promotionId?: string;
};

type ProductMetricsRow = {
  total: number;
  available: number;
  unavailable: number;
  hidden: number;
  withoutPrice: number;
};

type ReferencesQuery = {
  // Нет, пока продукт создаётся
  productId?: string;
  // Проверяется только присланное
  categoryId?: string;
  slug?: string;
  skus: string[];
  pictureIds: string[];
  componentIds: string[];
  modifierIds: string[];
  labelIds: string[];
  recommendationIds: string[];
  bundledIds: string[];
};

type ReferencesRow = {
  hasCategory: boolean;
  isSlugTaken: boolean;
  takenSkus: string[];
  picturesCount: number;
  componentsCount: number;
  modifiersCount: number;
  labelsCount: number;
  recommendationsCount: number;
  bundledCount: number;
};

const ORDER_BY = {
  position: (order) => ({ position: order }),
  name: (order, locale) => orderByLocalized("name", order, locale),
  // Продукты без цены всегда в конце
  price: (order) => ({ price: { sort: order, nulls: "last" } }),
  createdAt: (order) => ({ createdAt: order }),
  updatedAt: (order) => ({ updatedAt: order }),
} satisfies Record<ProductSortField, (order: Prisma.SortOrder, locale?: Locale) => Prisma.ProductOrderByWithRelationInput>;

const NAME_REF = { id: true, nameKk: true, nameRu: true, nameEn: true } as const;

const CATEGORY_REF = { ...NAME_REF, isEnabled: true } as const;

// Путь «напитки › кофе»; если категория или её родитель скрыты, покупатели не видят и продукт
const CATEGORY_PATH = {
  select: { ...CATEGORY_REF, parent: { select: CATEGORY_REF } },
} satisfies Prisma.CategoryDefaultArgs;

const MAIN_PICTURE = {
  select: { picture: PICTURE_REF },
  orderBy: POSITION_ASC,
  take: 1,
} satisfies Prisma.Product$picturesArgs;

const LABELS_ORDER = [
  { label: { position: "asc" } },
  { labelId: "asc" },
] satisfies Prisma.ProductLabelOrderByWithRelationInput[];

const PROMOTIONS_ORDER = [
  { promotion: { position: "asc" } },
  { promotionId: "asc" },
] satisfies Prisma.ProductPromotionOrderByWithRelationInput[];

const VISIBLE_LABELS = {
  where: { label: { isEnabled: true } },
  select: { label: { select: { ...NAME_REF, emoji: true, color: true } } },
  orderBy: LABELS_ORDER,
} satisfies Prisma.Product$labelsArgs;

// Идущие акции: по ним считается цена со скидкой
const toRunningPromotions = (now: Date) =>
  ({
    where: { promotion: toRunningPromotionWhere(now) },
    select: { promotion: { select: { ...NAME_REF, slug: true, discountType: true, discountValue: true } } },
    orderBy: PROMOTIONS_ORDER,
  }) satisfies Prisma.Product$promotionsArgs;

// Скрытые разновидности покупатель не видит, и цену они не меняют
const PRICED_VARIANTS = {
  where: { isEnabled: true },
  select: { id: true, price: true, isActive: true },
} satisfies Prisma.Product$variantsArgs;

const toRow = (now: Date) =>
  ({
    promotions: toRunningPromotions(now),
    variants: PRICED_VARIANTS,
    category: CATEGORY_PATH,
    pictures: MAIN_PICTURE,
    _count: { select: { variants: true } },
  }) satisfies Prisma.ProductInclude;

const VALUE_REF = {
  select: { ...NAME_REF, color: true, attributeId: true },
} satisfies Prisma.AttributeValueDefaultArgs;

const COMPONENT_REF = {
  select: {
    ...NAME_REF,
    note: true,
    mediaType: true,
    emoji: true,
    picture: PICTURE_REF,
    isAllergen: true,
    isEnabled: true,
  },
} satisfies Prisma.ComponentDefaultArgs;

const DETAIL = {
  category: CATEGORY_PATH,
  pictures: { select: { picture: PICTURE_REF }, orderBy: POSITION_ASC },
  attributes: {
    select: {
      attribute: {
        select: { ...NAME_REF, note: true, type: true, unitKk: true, unitRu: true, unitEn: true, isEnabled: true },
      },
      value: VALUE_REF,
      number: true,
      boolean: true,
    },
    orderBy: [{ attribute: { position: "asc" } }, { attributeId: "asc" }, { value: { position: "asc" } }],
  },
  variants: {
    select: {
      id: true,
      sku: true,
      price: true,
      isActive: true,
      isEnabled: true,
      productPicture: { select: { pictureId: true } },
      values: {
        select: { value: VALUE_REF },
        orderBy: [{ value: { attribute: { position: "asc" } } }, { valueId: "asc" }],
      },
    },
    orderBy: POSITION_ASC,
  },
  components: {
    select: { component: COMPONENT_REF, amount: true, unit: true, isRemovable: true },
    orderBy: POSITION_ASC,
  },
  modifiers: {
    select: {
      modifier: {
        select: {
          ...NAME_REF,
          note: true,
          isRequired: true,
          maxSelect: true,
          isActive: true,
          isEnabled: true,
          options: {
            select: {
              ...NAME_REF,
              component: COMPONENT_REF,
              price: true,
              isDefault: true,
              isActive: true,
              isEnabled: true,
            },
            orderBy: POSITION_ASC,
          },
        },
      },
      replacedComponentId: true,
    },
    orderBy: POSITION_ASC,
  },
  labels: {
    select: { label: { select: { ...NAME_REF, emoji: true, color: true, isEnabled: true } } },
    orderBy: LABELS_ORDER,
  },
  promotions: {
    select: {
      promotion: {
        select: {
          ...NAME_REF,
          slug: true,
          discountType: true,
          discountValue: true,
          startsAt: true,
          endsAt: true,
          isActive: true,
          isEnabled: true,
        },
      },
    },
    orderBy: PROMOTIONS_ORDER,
  },
  recommendations: { select: { recommended: PRODUCT_REF }, orderBy: POSITION_ASC },
  bundleGroups: {
    select: {
      ...NAME_REF,
      quantity: true,
      options: { select: { product: PRODUCT_REF, price: true }, orderBy: POSITION_ASC },
    },
    orderBy: POSITION_ASC,
  },
  bundleOptions: { select: { group: { select: { bundle: { select: NAME_REF } } } } },
} satisfies Prisma.ProductInclude;

const DESCRIPTION_REF = { descriptionKk: true, descriptionRu: true, descriptionEn: true } as const;

const VISIBLE_PRODUCT = { isEnabled: true, category: VISIBLE_CATEGORY } satisfies Prisma.ProductWhereInput;

// Что покупатель выбирает и что из этого выбрано сразу. Недоступное не считается
const CHOICES = {
  where: { modifier: { isEnabled: true, isActive: true } },
  select: {
    modifier: {
      select: {
        isRequired: true,
        maxSelect: true,
        options: {
          where: { isEnabled: true, isActive: true },
          select: { id: true, isDefault: true },
          orderBy: POSITION_ASC,
        },
      },
    },
  },
  orderBy: POSITION_ASC,
} satisfies Prisma.Product$modifiersArgs;

// По этим полям видно, можно ли заказать продукт прямо сейчас
const ORDERABLE = {
  isActive: true,
  availableFrom: true,
  availableUntil: true,
  category: { select: { isActive: true, parent: { select: { isActive: true } } } },
} satisfies Prisma.ProductSelect;

// Состав и модификаторы одинаковы у самого продукта и у продукта внутри набора
const VISIBLE_COMPOSITION = {
  components: {
    where: { component: { isEnabled: true } },
    select: { ...DETAIL.components.select, component: COMPONENT_REF },
    orderBy: POSITION_ASC,
  },
  modifiers: {
    where: { modifier: { isEnabled: true } },
    select: {
      modifier: {
        select: {
          ...NAME_REF,
          ...DESCRIPTION_REF,
          isRequired: true,
          maxSelect: true,
          isActive: true,
          options: {
            where: { isEnabled: true },
            select: { ...NAME_REF, component: COMPONENT_REF, price: true, isDefault: true, isActive: true },
            orderBy: POSITION_ASC,
          },
        },
      },
      replacedComponentId: true,
    },
    orderBy: POSITION_ASC,
  },
} satisfies Prisma.ProductInclude;

// Продукт для сайта: всё скрытое отсеивает сама база
const toVisibleBase = (now: Date) =>
  ({
    labels: VISIBLE_LABELS,
    promotions: toRunningPromotions(now),
    category: { select: { ...NAME_REF, isActive: true, parent: { select: { ...NAME_REF, isActive: true } } } },
    // Вместе со скрытыми: если скрыты все разновидности, выбирать не из чего и заказать продукт нельзя
    _count: { select: { variants: true } },
  }) satisfies Prisma.ProductInclude;

const toVisibleRow = (now: Date) =>
  ({
    ...toVisibleBase(now),
    pictures: MAIN_PICTURE,
    variants: PRICED_VARIANTS,
    modifiers: CHOICES,
    bundleGroups: {
      select: {
        id: true,
        quantity: true,
        options: {
          select: { price: true, product: { select: { ...ORDERABLE, id: true, price: true, modifiers: CHOICES } } },
        },
      },
      orderBy: POSITION_ASC,
    },
  }) satisfies Prisma.ProductInclude;

const toVisibleDetail = (now: Date) =>
  ({
    ...toVisibleBase(now),
    pictures: DETAIL.pictures,
    attributes: { ...DETAIL.attributes, where: { attribute: { isEnabled: true } } },
    // Атрибут разновидностей отдаём, даже если он скрыт: без него покупателю нечего выбирать
    variants: {
      where: { isEnabled: true },
      select: {
        ...DETAIL.variants.select,
        values: {
          select: {
            value: { select: { ...VALUE_REF.select, attribute: { select: { ...NAME_REF, type: true } } } },
          },
          orderBy: DETAIL.variants.select.values.orderBy,
        },
      },
      orderBy: POSITION_ASC,
    },
    ...VISIBLE_COMPOSITION,
    // Скрытый продукт в наборе остаётся: воду могут не продавать отдельно
    bundleGroups: {
      select: {
        ...DETAIL.bundleGroups.select,
        options: {
          select: {
            price: true,
            product: {
              select: {
                ...PRODUCT_REF.select,
                ...ORDERABLE,
                category: {
                  select: { isActive: true, isEnabled: true, parent: { select: { isActive: true, isEnabled: true } } },
                },
                slug: true,
                ...VISIBLE_COMPOSITION,
              },
            },
          },
          orderBy: POSITION_ASC,
        },
      },
      orderBy: POSITION_ASC,
    },
    recommendations: {
      where: { recommended: VISIBLE_PRODUCT },
      select: { recommended: { include: toVisibleRow(now) } },
      orderBy: POSITION_ASC,
    },
  }) satisfies Prisma.ProductInclude;

export type VisibleProductRow = Prisma.ProductGetPayload<{ include: ReturnType<typeof toVisibleRow> }>;

export type VisibleProductDetail = Prisma.ProductGetPayload<{ include: ReturnType<typeof toVisibleDetail> }>;

export type ProductRow = Prisma.ProductGetPayload<{ include: ReturnType<typeof toRow> }>;

export type ProductDetail = Prisma.ProductGetPayload<{ include: typeof DETAIL }>;

const toSearchWhere = (search?: string): Prisma.ProductWhereInput =>
  search ? { OR: [containsAny(SEARCH_FIELDS, search), { variants: { some: containsAny(["sku"], search) } }] } : {};

// Вместе с продуктами подкатегорий
const toSectionWhere = (categoryId?: string): Prisma.ProductWhereInput =>
  categoryId ? { category: { OR: [{ id: categoryId }, { parentId: categoryId }] } } : {};

// Строки этих таблиц база удаляет сама, вместе с разновидностями и местами набора
const CASCADE_TABLES = new Set(["ProductVariantValue", "ProductBundleOption"]);

// В каком столбце записан сам продукт; у остальных таблиц это productId
const OWNER_COLUMN: Partial<Record<string, string>> = { ProductBundleGroup: "bundleId" };

const toTableEntries = (rows: RelationRows) => Object.entries(rows).filter(([, tableRows]) => tableRows !== undefined);

@Injectable()
export class ProductRepository {
  constructor(private readonly prisma: PrismaService) {}

  transaction<T>(callback: (client: DatabaseClient) => Promise<T>) {
    return this.prisma.$transaction(callback);
  }

  findPage({ search, categoryId, ...flags }: ProductFilter, sort: ProductSort, page: ProductPage, now: Date) {
    const where: Prisma.ProductWhereInput = {
      AND: [flags, toSectionWhere(categoryId), toSearchWhere(search)],
    };

    // Два запроса сразу по разным соединениям: в транзакции они шли бы друг за другом
    return Promise.all([
      this.prisma.product.findMany({
        where,
        orderBy: toStableOrderBy(ORDER_BY[sort.sortBy](sort.sortOrder, sort.locale)),
        include: toRow(now),
        ...page,
      }),
      this.prisma.product.count({ where }),
    ]);
  }

  async countMetrics() {
    const [row] = await this.prisma.$queryRaw<ProductMetricsRow[]>`
      SELECT
        count(*)::int AS total,
        count(*) FILTER (WHERE "isEnabled" AND "isActive")::int AS available,
        count(*) FILTER (WHERE "isEnabled" AND NOT "isActive")::int AS unavailable,
        count(*) FILTER (WHERE NOT "isEnabled")::int AS hidden,
        count(*) FILTER (
          WHERE "price" IS NULL AND NOT EXISTS (
            SELECT 1 FROM "ProductVariant"
            WHERE "productId" = "Product"."id" AND "isEnabled" AND "ProductVariant"."price" IS NOT NULL
          )
        )::int AS "withoutPrice"
      FROM "Product"
    `;
    return row;
  }

  findById(id: string) {
    return this.prisma.product.findUnique({ where: { id }, include: DETAIL });
  }

  findIds(ids: string[], client: DatabaseClient = this.prisma) {
    return client.product.findMany({ where: { id: { in: ids } }, select: { id: true } });
  }

  // Вместе с наборами, в которые входит продукт
  findManyWithBundles(ids: string[], client: DatabaseClient = this.prisma) {
    return client.product.findMany({
      where: { id: { in: ids } },
      select: { id: true, bundleOptions: { select: { group: { select: { bundleId: true } } } } },
    });
  }

  // Атрибуты категории или её родителя и те, что у продукта уже есть: категория могла от них отказаться позже
  findAllowedAttributes(categoryId: string, savedIds: string[], valueIds: string[]) {
    return this.prisma.attribute.findMany({
      where: { OR: [toCategoryWhere(categoryId), { id: { in: savedIds } }] },
      select: { id: true, type: true, values: { where: { id: { in: valueIds } }, select: { id: true } } },
    });
  }

  // Всё, что проверяется перед записью, одним запросом: база далеко, каждое обращение стоит сотни миллисекунд
  async findReferences({ productId, categoryId, slug, skus, ...ids }: ReferencesQuery) {
    // Для нового продукта чужие все: IS DISTINCT FROM сравнивает и с NULL
    const ownId = productId ?? null;
    const [row] = await this.prisma.$queryRaw<ReferencesRow[]>`
      SELECT
        EXISTS (SELECT 1 FROM "Category" WHERE "id" = ${categoryId ?? null}::text) AS "hasCategory",
        EXISTS (
          SELECT 1 FROM "Product" WHERE "slug" = ${slug ?? null}::text AND "id" IS DISTINCT FROM ${ownId}::text
        ) AS "isSlugTaken",
        ARRAY(
          SELECT "sku" FROM "Product" WHERE "sku" = ANY(${skus}::text[]) AND "id" IS DISTINCT FROM ${ownId}::text
          UNION
          SELECT "sku" FROM "ProductVariant"
          WHERE "sku" = ANY(${skus}::text[]) AND "productId" IS DISTINCT FROM ${ownId}::text
        ) AS "takenSkus",
        (
          SELECT count(*)::int FROM "Picture"
          WHERE "id" = ANY(${ids.pictureIds}::text[]) AND "status" = ${PictureStatus.READY}::"PictureStatus"
        ) AS "picturesCount",
        (SELECT count(*)::int FROM "Component" WHERE "id" = ANY(${ids.componentIds}::text[])) AS "componentsCount",
        (SELECT count(*)::int FROM "Modifier" WHERE "id" = ANY(${ids.modifierIds}::text[])) AS "modifiersCount",
        (SELECT count(*)::int FROM "Label" WHERE "id" = ANY(${ids.labelIds}::text[])) AS "labelsCount",
        (SELECT count(*)::int FROM "Product" WHERE "id" = ANY(${ids.recommendationIds}::text[])) AS "recommendationsCount",
        (
          SELECT count(*)::int FROM "Product" AS bundled
          WHERE bundled."id" = ANY(${ids.bundledIds}::text[]) AND bundled."type" = ${ProductType.SIMPLE}::"ProductType"
            AND NOT EXISTS (SELECT 1 FROM "ProductVariant" WHERE "productId" = bundled."id")
        ) AS "bundledCount"
    `;
    return row;
  }

  async getNextPosition() {
    const { _max } = await this.prisma.product.aggregate({ _max: { position: true } });
    return toNextPosition(_max.position);
  }

  async create(data: Omit<Prisma.ProductUncheckedCreateInput, "id">, relations: ProductRelations) {
    const id = nanoid();
    await this.prisma.$transaction([
      this.prisma.product.create({ data: { ...data, id } }),
      this.insertRelations(toRelationRows(id, relations)),
    ]);
    return this.getById(id);
  }

  // Связи заменяются целиком: удаление и вставка — по одному запросу при любом числе строк.
  // Сам продукт обновляется первым: его строка блокируется, и два сохранения сразу не смешают свои списки.
  // Читается продукт отдельно: с include после обновления Prisma загружает связи по одной
  async update(id: string, data: Prisma.ProductUncheckedUpdateInput, relations: Partial<ProductRelations>) {
    const updating = this.prisma.product.update({ where: { id }, data: { ...data, updatedAt: new Date() } });

    if (Object.keys(relations).length === 0) {
      await updating;
    } else {
      const rows = toRelationRows(id, relations);
      await this.prisma.$transaction([updating, this.deleteRelations(id, rows), this.insertRelations(rows)]);
    }
    return this.getById(id);
  }

  updateMany(ids: string[], data: Prisma.ProductUpdateManyMutationInput, client: DatabaseClient = this.prisma) {
    return client.product.updateMany({ where: { id: { in: ids } }, data });
  }

  // Содержимое наборов первым: иначе база не дала бы удалить набор вместе с его продуктами
  async deleteMany(ids: string[], client: DatabaseClient = this.prisma) {
    await client.productBundleGroup.deleteMany({ where: { bundleId: { in: ids } } });
    return client.product.deleteMany({ where: { id: { in: ids } } });
  }

  findVisiblePage(filter: VisibleProductFilter, sort: ProductSort, page: ProductPage, now: Date) {
    const { search, categoryId, promotionId } = filter;
    const where: Prisma.ProductWhereInput = {
      AND: [
        VISIBLE_PRODUCT,
        toSectionWhere(categoryId),
        promotionId ? { promotions: { some: { promotionId, promotion: toVisiblePromotionWhere(now) } } } : {},
        toSearchWhere(search),
      ],
    };

    return Promise.all([
      this.prisma.product.findMany({
        where,
        orderBy: toStableOrderBy(ORDER_BY[sort.sortBy](sort.sortOrder, sort.locale)),
        include: toVisibleRow(now),
        ...page,
      }),
      this.prisma.product.count({ where }),
    ]);
  }

  findVisibleByKey(key: string, now: Date) {
    return this.prisma.product.findFirst({
      where: { AND: [VISIBLE_PRODUCT, { OR: [{ id: key }, { slug: key }] }] },
      include: toVisibleDetail(now),
    });
  }

  private getById(id: string) {
    return this.prisma.product.findUniqueOrThrow({ where: { id }, include: DETAIL });
  }

  private deleteRelations(productId: string, rows: RelationRows) {
    const deletions = toTableEntries(rows)
      .filter(([table]) => !CASCADE_TABLES.has(table))
      .map(([table]) => {
        const name = Prisma.raw(`"${table}"`);
        const owner = Prisma.raw(`"${OWNER_COLUMN[table] ?? "productId"}"`);
        return Prisma.sql`${name} AS (DELETE FROM ${name} WHERE ${owner} = ${productId})`;
      });
    return this.prisma.$executeRaw`WITH ${Prisma.join(deletions)} SELECT 1`;
  }

  // Названия таблиц и столбцов берутся из типов базы, поэтому список столбцов не повторяется.
  // Порядок таблиц не важен: ссылки между ними база проверяет в конце запроса
  private insertRelations(rows: RelationRows) {
    const insertions = toTableEntries(rows).map(([table, tableRows]) => {
      const name = Prisma.raw(`"${table}"`);
      return Prisma.sql`${name} AS (
        INSERT INTO ${name} SELECT * FROM jsonb_populate_recordset(NULL::${name}, ${JSON.stringify(tableRows)}::jsonb)
      )`;
    });
    return this.prisma.$executeRaw`WITH ${Prisma.join(insertions)} SELECT 1`;
  }
}

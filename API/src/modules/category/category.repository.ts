import { Injectable } from "@nestjs/common";
import { PICTURE_REF } from "@/modules/picture";
import {
  containsAny,
  MediaType,
  POSITION_ASC,
  Prisma,
  PrismaService,
  toNextPosition,
  type DatabaseClient,
} from "@/shared/database";
import { localizedFields, orderByLocalized, type Locale } from "@/shared/i18n";
import { toStableOrderBy } from "@/shared/pagination";
import { countProducts } from "./count-products";
import type { CategorySortField } from "./dto/category-list-query.dto";

export const CATEGORY_SEARCH_FIELDS = localizedFields("name");

export type CategoryFilter = {
  search?: string;
  parentId?: "root" | (string & {});
  isActive?: boolean;
  isEnabled?: boolean;
  mediaType?: MediaType;
  hasProducts?: boolean;
};

export type CategorySort = {
  sortBy: CategorySortField;
  sortOrder: Prisma.SortOrder;
  // Язык названий, по которым сортируют
  locale?: Locale;
};

export type CategoryPage = {
  skip: number;
  take: number;
};

// Какие строки взять из базы и в каком порядке их вернуть
type CategoryPageQuery = {
  query: Pick<Prisma.CategoryFindManyArgs, "where" | "orderBy" | "skip" | "take">;
  arrange: <T extends { id: string }>(rows: T[]) => T[];
};

type CategoryMetricsRow = {
  total: number;
  roots: number;
  available: number;
  unavailable: number;
  hidden: number;
  emoji: number;
  picture: number;
  none: number;
};

const ORDER_BY = {
  position: (order) => ({ position: order }),
  name: (order, locale) => orderByLocalized("name", order, locale),
  // Только собственные продукты: подходит подкатегориям, остальные расставляет resolvePage
  products: (order) => ({ products: { _count: order } }),
  createdAt: (order) => ({ createdAt: order }),
  updatedAt: (order) => ({ updatedAt: order }),
} satisfies Record<CategorySortField, (order: Prisma.SortOrder, locale?: Locale) => Prisma.CategoryOrderByWithRelationInput>;

const WITH_PICTURE = { picture: PICTURE_REF } satisfies Prisma.CategoryInclude;

const USAGE = { _count: { select: { children: true, products: true } } } as const;

const PRODUCTS_COUNT = { select: { _count: { select: { products: true } } } } as const;

// Строка панели: картинка, число подкатегорий и собственных продуктов
const SECRET_ROW = { ...WITH_PICTURE, ...USAGE } satisfies Prisma.CategoryInclude;

const PARENT_REF = {
  select: { id: true, nameKk: true, nameRu: true, nameEn: true, isActive: true, isEnabled: true },
} satisfies Prisma.CategoryDefaultArgs;

// Тот же порядок, что у списка выбора в форме
const ATTRIBUTE_REFS = {
  select: { id: true },
  orderBy: toStableOrderBy({ position: "asc" }),
} satisfies Prisma.Category$attributesArgs;

const DETAIL = {
  ...SECRET_ROW,
  attributes: ATTRIBUTE_REFS,
  children: { orderBy: POSITION_ASC, include: SECRET_ROW },
} satisfies Prisma.CategoryInclude;

const VISIBLE_CHILDREN = {
  ...WITH_PICTURE,
  children: { where: { isEnabled: true }, orderBy: POSITION_ASC, include: WITH_PICTURE },
} satisfies Prisma.CategoryInclude;

const OPTION_SELECT = {
  id: true,
  nameKk: true,
  nameRu: true,
  nameEn: true,
  emoji: true,
  isActive: true,
  isEnabled: true,
  attributes: ATTRIBUTE_REFS,
} satisfies Prisma.CategorySelect;

// Для выбора в формах и фильтрах: родителем бывает только корневая, а продукт кладут и в подкатегорию
const ROOT_SELECT = {
  ...OPTION_SELECT,
  children: { select: OPTION_SELECT, orderBy: POSITION_ASC },
} satisfies Prisma.CategorySelect;

// Покупатели не видят категорию, если скрыта она сама или её родитель
export const VISIBLE_CATEGORY = {
  isEnabled: true,
  OR: [{ parentId: null }, { parent: { isEnabled: true } }],
} satisfies Prisma.CategoryWhereInput;

const WITH_PRODUCTS: Prisma.CategoryWhereInput = {
  OR: [{ products: { some: {} } }, { children: { some: { products: { some: {} } } } }],
};

const toProductsWhere = (hasProducts?: boolean): Prisma.CategoryWhereInput => {
  if (hasProducts === undefined) return {};
  return hasProducts ? WITH_PRODUCTS : { NOT: WITH_PRODUCTS };
};

const toFlagsWhere = (filter: CategoryFilter): Prisma.CategoryWhereInput => ({
  isActive: filter.isActive,
  isEnabled: filter.isEnabled,
  mediaType: filter.mediaType,
  ...toProductsWhere(filter.hasProducts),
});

const toOrderBy = ({ sortBy, sortOrder, locale }: CategorySort) =>
  toStableOrderBy(ORDER_BY[sortBy](sortOrder, locale));

const toParentWhere = (parentId: CategoryFilter["parentId"]): Prisma.CategoryWhereInput =>
  parentId === undefined ? {} : { parentId: parentId === "root" ? null : parentId };

@Injectable()
export class CategoryRepository {
  constructor(private readonly prisma: PrismaService) {}

  transaction<T>(callback: (client: DatabaseClient) => Promise<T>) {
    return this.prisma.$transaction(callback);
  }

  async findTreePage(filter: CategoryFilter, sort: CategorySort, page: CategoryPage) {
    const flagsWhere = toFlagsWhere(filter);
    const matchWhere: Prisma.CategoryWhereInput = {
      AND: [flagsWhere, containsAny(CATEGORY_SEARCH_FIELDS, filter.search)],
    };
    const hasMatchFilter = [
      filter.search,
      filter.isActive,
      filter.isEnabled,
      filter.mediaType,
      filter.hasProducts,
    ].some((value) => value !== undefined);
    const where: Prisma.CategoryWhereInput = {
      parentId: null,
      id: filter.parentId && filter.parentId !== "root" ? filter.parentId : undefined,
      // Prisma считает пустое условие внутри OR ложным, поэтому без фильтров OR не добавляем: нужны все разделы
      ...(hasMatchFilter && { OR: [matchWhere, { children: { some: matchWhere } }] }),
    };
    const orderBy = toOrderBy(sort);
    const { query, arrange } = await this.resolvePage(where, sort, page);

    const [sections, total] = await this.prisma.$transaction([
      this.prisma.category.findMany({
        ...query,
        include: { ...SECRET_ROW, children: { where: flagsWhere, orderBy, include: SECRET_ROW } },
      }),
      this.prisma.category.count({ where }),
    ]);
    return [arrange(sections), total] as const;
  }

  async findFlatPage(filter: CategoryFilter, sort: CategorySort, page: CategoryPage) {
    const where: Prisma.CategoryWhereInput = {
      AND: [toFlagsWhere(filter), toParentWhere(filter.parentId), containsAny(CATEGORY_SEARCH_FIELDS, filter.search)],
    };

    const { query, arrange } = await this.resolvePage(where, sort, page);

    const [rows, total] = await this.prisma.$transaction([
      this.prisma.category.findMany({
        ...query,
        include: { ...SECRET_ROW, parent: PARENT_REF, children: PRODUCTS_COUNT },
      }),
      this.prisma.category.count({ where }),
    ]);
    return [arrange(rows), total] as const;
  }

  // Все счётчики одним запросом: база далеко, каждое обращение стоит сотни миллисекунд.
  // Статусы как у витрины: isEnabled = false — скрыта, isActive = false — видна, но недоступна
  async countMetrics() {
    const [row] = await this.prisma.$queryRaw<CategoryMetricsRow[]>`
      SELECT
        count(*)::int AS total,
        count(*) FILTER (WHERE "parentId" IS NULL)::int AS roots,
        count(*) FILTER (WHERE "isEnabled" AND "isActive")::int AS available,
        count(*) FILTER (WHERE "isEnabled" AND NOT "isActive")::int AS unavailable,
        count(*) FILTER (WHERE NOT "isEnabled")::int AS hidden,
        count(*) FILTER (WHERE "mediaType" = ${MediaType.EMOJI}::"MediaType")::int AS emoji,
        count(*) FILTER (WHERE "mediaType" = ${MediaType.PICTURE}::"MediaType")::int AS picture,
        count(*) FILTER (WHERE "mediaType" = ${MediaType.NONE}::"MediaType")::int AS none
      FROM "Category"
    `;
    return row;
  }

  findRoots() {
    return this.prisma.category.findMany({ where: { parentId: null }, select: ROOT_SELECT, orderBy: POSITION_ASC });
  }

  findById(id: string, client: DatabaseClient = this.prisma) {
    return client.category.findUnique({ where: { id }, include: DETAIL });
  }

  findHierarchyById(id: string, client: DatabaseClient = this.prisma) {
    return client.category.findUnique({ where: { id }, select: { id: true, parentId: true } });
  }

  findIds(ids: string[], client: DatabaseClient = this.prisma) {
    return client.category.findMany({ where: { id: { in: ids } }, select: { id: true } });
  }

  findManyWithUsage(ids: string[], client: DatabaseClient = this.prisma) {
    return client.category.findMany({ where: { id: { in: ids } }, select: { id: true, ...USAGE } });
  }

  countAttributes(ids: string[], client: DatabaseClient = this.prisma) {
    return client.attribute.count({ where: { id: { in: ids } } });
  }

  async getNextPosition(parentId: string | null, client: DatabaseClient = this.prisma) {
    const { _max } = await client.category.aggregate({ where: { parentId }, _max: { position: true } });
    return toNextPosition(_max.position);
  }

  create(data: Prisma.CategoryUncheckedCreateInput, client: DatabaseClient = this.prisma) {
    return client.category.create({ data, include: DETAIL });
  }

  update(id: string, data: Prisma.CategoryUncheckedUpdateInput, client: DatabaseClient = this.prisma) {
    return client.category.update({ where: { id }, data, include: DETAIL });
  }

  updateMany(ids: string[], data: Prisma.CategoryUpdateManyMutationInput, client: DatabaseClient = this.prisma) {
    return client.category.updateMany({ where: { id: { in: ids } }, data });
  }

  deleteMany(ids: string[], client: DatabaseClient = this.prisma) {
    return client.category.deleteMany({ where: { id: { in: ids } } });
  }

  findVisibleTree() {
    return this.prisma.category.findMany({
      where: { parentId: null, isEnabled: true },
      include: VISIBLE_CHILDREN,
      orderBy: POSITION_ASC,
    });
  }

  // База не умеет сортировать по сумме с подкатегориями, поэтому по продуктам порядок считается здесь,
  // по лёгкому списку: категорий в магазине немного
  private async resolvePage(
    where: Prisma.CategoryWhereInput,
    sort: CategorySort,
    { skip, take }: CategoryPage,
  ): Promise<CategoryPageQuery> {
    if (sort.sortBy !== "products") {
      return { query: { where, orderBy: toOrderBy(sort), skip, take }, arrange: (rows) => rows };
    }

    const categories = await this.prisma.category.findMany({
      where,
      select: { id: true, ...PRODUCTS_COUNT.select, children: PRODUCTS_COUNT },
      orderBy: toStableOrderBy(POSITION_ASC),
    });
    const direction = sort.sortOrder === "asc" ? 1 : -1;
    const ids = categories
      .sort((first, second) => direction * (countProducts(first) - countProducts(second)))
      .slice(skip, skip + take)
      .map(({ id }) => id);

    return {
      query: { where: { id: { in: ids } } },
      arrange: (rows) => rows.toSorted((first, second) => ids.indexOf(first.id) - ids.indexOf(second.id)),
    };
  }
}

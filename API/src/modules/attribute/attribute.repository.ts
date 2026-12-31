import { Injectable } from "@nestjs/common";
import { nanoid } from "nanoid";
import {
  containsAny,
  POSITION_ASC,
  Prisma,
  PrismaService,
  toNextPosition,
  AttributeType,
  type DatabaseClient,
} from "@/shared/database";
import { localizedFields, orderByLocalized, type Locale } from "@/shared/i18n";
import { toStableOrderBy } from "@/shared/pagination";
import type { AttributeSortField } from "./dto/attribute-list-query.dto";
import type { SavedValue } from "./dto/update-attribute.dto";

const SEARCH_FIELDS = [...localizedFields("name"), "note"] as const;

// Сколько значений показывает строка списка
const PREVIEW_VALUES = 8;

export type AttributeFilter = {
  search?: string;
  type?: AttributeType;
  isEnabled?: boolean;
  isFilterable?: boolean;
};

export type AttributeSort = {
  sortBy: AttributeSortField;
  sortOrder: Prisma.SortOrder;
  // Язык названий, по которым сортируют
  locale?: Locale;
};

type AttributePage = {
  skip: number;
  take: number;
};

type AttributeMetricsRow = {
  total: number;
  visible: number;
  hidden: number;
  filterable: number;
};

const ORDER_BY = {
  position: (order) => ({ position: order }),
  name: (order, locale) => orderByLocalized("name", order, locale),
  createdAt: (order) => ({ createdAt: order }),
  updatedAt: (order) => ({ updatedAt: order }),
} satisfies Record<AttributeSortField, (order: Prisma.SortOrder, locale?: Locale) => Prisma.AttributeOrderByWithRelationInput>;

const VALUES = {
  orderBy: POSITION_ASC,
  omit: { attributeId: true, createdAt: true, updatedAt: true },
} satisfies Prisma.Attribute$valuesArgs;

const WITH_RELATIONS = {
  values: VALUES,
  categories: {
    select: { id: true, nameKk: true, nameRu: true, nameEn: true },
    orderBy: POSITION_ASC,
  },
} satisfies Prisma.AttributeInclude;

// Значение есть у продукта: в характеристиках или у разновидности
const USED_VALUE: Prisma.AttributeValueWhereInput = { OR: [{ products: { some: {} } }, { variants: { some: {} } }] };

// По каким атрибутам ищет фильтр сайта. Числа не берём: из десятков разных весов выбирать нечего
const FILTERABLE_ATTRIBUTE = {
  isEnabled: true,
  isFilterable: true,
  type: { not: AttributeType.NUMBER },
} satisfies Prisma.AttributeWhereInput;

// Атрибуты, которые выбрала сама категория или её родитель
export const toCategoryWhere = (categoryId?: string): Prisma.AttributeWhereInput =>
  categoryId === undefined
    ? {}
    : { categories: { some: { OR: [{ id: categoryId }, { children: { some: { id: categoryId } } }] } } };

@Injectable()
export class AttributeRepository {
  constructor(private readonly prisma: PrismaService) {}

  transaction<T>(callback: (client: DatabaseClient) => Promise<T>) {
    return this.prisma.$transaction(callback);
  }

  findPage({ search, ...filter }: AttributeFilter, sort: AttributeSort, page: AttributePage) {
    const where: Prisma.AttributeWhereInput = { AND: [filter, containsAny(SEARCH_FIELDS, search)] };

    return this.prisma.$transaction([
      this.prisma.attribute.findMany({
        where,
        orderBy: toStableOrderBy(ORDER_BY[sort.sortBy](sort.sortOrder, sort.locale)),
        include: {
          ...WITH_RELATIONS,
          values: { ...VALUES, take: PREVIEW_VALUES },
          _count: { select: { values: true } },
        },
        ...page,
      }),
      this.prisma.attribute.count({ where }),
    ]);
  }

  // Все счётчики одним запросом: база далеко, каждое обращение стоит сотни миллисекунд
  async countMetrics() {
    const [row] = await this.prisma.$queryRaw<AttributeMetricsRow[]>`
      SELECT
        count(*)::int AS total,
        count(*) FILTER (WHERE "isEnabled")::int AS visible,
        count(*) FILTER (WHERE NOT "isEnabled")::int AS hidden,
        count(*) FILTER (WHERE "isEnabled" AND "isFilterable")::int AS filterable
      FROM "Attribute"
    `;
    return row;
  }

  findById(id: string) {
    return this.prisma.attribute.findUnique({ where: { id }, include: WITH_RELATIONS });
  }

  findIds(ids: string[], client: DatabaseClient = this.prisma) {
    return client.attribute.findMany({ where: { id: { in: ids } }, select: { id: true } });
  }

  findUsedIds(ids: string[], client: DatabaseClient = this.prisma) {
    return client.attribute.findMany({
      where: { id: { in: ids }, OR: [{ products: { some: {} } }, { values: { some: USED_VALUE } }] },
      select: { id: true },
    });
  }

  countUsedValues(ids: string[]) {
    return this.prisma.attributeValue.count({ where: { id: { in: ids }, ...USED_VALUE } });
  }

  // Все атрибуты без порций вместе со значениями: из них выбирает категория, по ним заполняют продукт
  findOptions() {
    return this.prisma.attribute.findMany({
      omit: { isFilterable: true, position: true, createdAt: true, updatedAt: true },
      include: { values: VALUES },
      orderBy: toStableOrderBy(ORDER_BY.position("asc")),
    });
  }

  findFilterable() {
    return this.prisma.attribute.findMany({
      where: FILTERABLE_ATTRIBUTE,
      orderBy: toStableOrderBy(ORDER_BY.position("asc")),
      include: { values: VALUES },
    });
  }

  async getNextPosition() {
    const { _max } = await this.prisma.attribute.aggregate({ _max: { position: true } });
    return toNextPosition(_max.position);
  }

  create(data: Omit<Prisma.AttributeUncheckedCreateInput, "values">, values: Omit<SavedValue, "id">[]) {
    return this.prisma.attribute.create({
      data: {
        ...data,
        values: { createMany: { data: values.map((value, index) => ({ ...value, position: index + 1 })) } },
      },
      include: WITH_RELATIONS,
    });
  }

  // Значения заменяются тремя запросами в одном пакете при любом их числе: по запросу на значение было бы долго,
  // база далеко. Принадлежность id атрибуту проверяет сервис
  async update(id: string, data: Prisma.AttributeUncheckedUpdateInput, values?: SavedValue[]) {
    const saving = this.prisma.attribute.update({ where: { id }, data, include: WITH_RELATIONS });
    if (!values?.length) return saving;

    const rows = values.map((value, index) => ({ ...value, id: value.id ?? nanoid(), position: index + 1 }));

    const [, , attribute] = await this.prisma.$transaction([
      this.prisma.attributeValue.deleteMany({
        where: { attributeId: id, id: { notIn: rows.map((row) => row.id) } },
      }),
      this.prisma.$executeRaw`
        INSERT INTO "AttributeValue" (
          "id", "attributeId", "nameKk", "nameRu", "nameEn", "color", "position", "updatedAt"
        )
        VALUES ${Prisma.join(
          rows.map(
            (row) => Prisma.sql`(
              ${row.id}, ${id}, ${row.nameKk}, ${row.nameRu}, ${row.nameEn}, ${row.color}, ${row.position}, now()
            )`,
          ),
        )}
        ON CONFLICT ("id") DO UPDATE SET
          "nameKk" = EXCLUDED."nameKk",
          "nameRu" = EXCLUDED."nameRu",
          "nameEn" = EXCLUDED."nameEn",
          "color" = EXCLUDED."color",
          "position" = EXCLUDED."position",
          "updatedAt" = EXCLUDED."updatedAt"
      `,
      saving,
    ]);
    return attribute;
  }

  updateMany(ids: string[], data: Prisma.AttributeUpdateManyMutationInput, client: DatabaseClient = this.prisma) {
    return client.attribute.updateMany({ where: { id: { in: ids } }, data });
  }

  deleteMany(ids: string[], client: DatabaseClient = this.prisma) {
    return client.attribute.deleteMany({ where: { id: { in: ids } } });
  }
}

import { Injectable } from "@nestjs/common";
import { PICTURE_REF } from "@/modules/picture";
import { containsAny, Prisma, PrismaService, toNextPosition, type DatabaseClient } from "@/shared/database";
import { localizedFields, orderByLocalized, type Locale } from "@/shared/i18n";
import { toStableOrderBy } from "@/shared/pagination";
import type { ComponentSortField } from "./dto/component-list-query.dto";

const SEARCH_FIELDS = [...localizedFields("name"), "note"] as const;

export type ComponentFilter = {
  search?: string;
  isEnabled?: boolean;
  isAllergen?: boolean;
};

export type ComponentSort = {
  sortBy: ComponentSortField;
  sortOrder: Prisma.SortOrder;
  // Язык названий, по которым сортируют
  locale?: Locale;
};

type ComponentPage = {
  skip: number;
  take: number;
};

type ComponentMetricsRow = {
  total: number;
  visible: number;
  hidden: number;
  allergens: number;
};

const ORDER_BY = {
  position: (order) => ({ position: order }),
  name: (order, locale) => orderByLocalized("name", order, locale),
  createdAt: (order) => ({ createdAt: order }),
  updatedAt: (order) => ({ updatedAt: order }),
} satisfies Record<ComponentSortField, (order: Prisma.SortOrder, locale?: Locale) => Prisma.ComponentOrderByWithRelationInput>;

const WITH_RELATIONS = {
  picture: PICTURE_REF,
  modifierOptions: {
    select: { modifier: { select: { id: true, nameKk: true, nameRu: true, nameEn: true } } },
    orderBy: [{ modifier: { position: "asc" } }, { modifierId: "asc" }],
  },
} satisfies Prisma.ComponentInclude;

@Injectable()
export class ComponentRepository {
  constructor(private readonly prisma: PrismaService) {}

  transaction<T>(callback: (client: DatabaseClient) => Promise<T>) {
    return this.prisma.$transaction(callback);
  }

  findPage({ search, ...flags }: ComponentFilter, sort: ComponentSort, page: ComponentPage) {
    const where: Prisma.ComponentWhereInput = { AND: [flags, containsAny(SEARCH_FIELDS, search)] };

    return this.prisma.$transaction([
      this.prisma.component.findMany({
        where,
        orderBy: toStableOrderBy(ORDER_BY[sort.sortBy](sort.sortOrder, sort.locale)),
        include: WITH_RELATIONS,
        ...page,
      }),
      this.prisma.component.count({ where }),
    ]);
  }

  // Все счётчики одним запросом: база далеко, каждое обращение стоит сотни миллисекунд
  async countMetrics() {
    const [row] = await this.prisma.$queryRaw<ComponentMetricsRow[]>`
      SELECT
        count(*)::int AS total,
        count(*) FILTER (WHERE "isEnabled")::int AS visible,
        count(*) FILTER (WHERE NOT "isEnabled")::int AS hidden,
        count(*) FILTER (WHERE "isAllergen")::int AS allergens
      FROM "Component"
    `;
    return row;
  }

  // Все компоненты без порций: из них выбирает вариант модификатора
  findOptions() {
    return this.prisma.component.findMany({
      select: {
        id: true,
        nameKk: true,
        nameRu: true,
        nameEn: true,
        note: true,
        mediaType: true,
        emoji: true,
        picture: PICTURE_REF,
        isAllergen: true,
        isEnabled: true,
      },
      orderBy: toStableOrderBy(ORDER_BY.position("asc")),
    });
  }

  findById(id: string, client: DatabaseClient = this.prisma) {
    return client.component.findUnique({ where: { id }, include: WITH_RELATIONS });
  }

  findIds(ids: string[], client: DatabaseClient = this.prisma) {
    return client.component.findMany({ where: { id: { in: ids } }, select: { id: true } });
  }

  findManyWithUsage(ids: string[], client: DatabaseClient = this.prisma) {
    return client.component.findMany({
      where: { id: { in: ids } },
      select: { id: true, _count: { select: { modifierOptions: true, products: true } } },
    });
  }

  async getNextPosition() {
    const { _max } = await this.prisma.component.aggregate({ _max: { position: true } });
    return toNextPosition(_max.position);
  }

  create(data: Prisma.ComponentUncheckedCreateInput) {
    return this.prisma.component.create({ data, include: WITH_RELATIONS });
  }

  update(id: string, data: Prisma.ComponentUncheckedUpdateInput) {
    return this.prisma.component.update({ where: { id }, data, include: WITH_RELATIONS });
  }

  updateMany(ids: string[], data: Prisma.ComponentUpdateManyMutationInput, client: DatabaseClient = this.prisma) {
    return client.component.updateMany({ where: { id: { in: ids } }, data });
  }

  deleteMany(ids: string[], client: DatabaseClient = this.prisma) {
    return client.component.deleteMany({ where: { id: { in: ids } } });
  }
}

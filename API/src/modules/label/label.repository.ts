import { Injectable } from "@nestjs/common";
import { containsAny, Prisma, PrismaService, toNextPosition, type DatabaseClient } from "@/shared/database";
import { localizedFields, orderByLocalized, type Locale } from "@/shared/i18n";
import { toStableOrderBy } from "@/shared/pagination";
import type { LabelSortField } from "./dto/label-list-query.dto";

const SEARCH_FIELDS = localizedFields("name");

export type LabelFilter = {
  search?: string;
  isEnabled?: boolean;
};

export type LabelSort = {
  sortBy: LabelSortField;
  sortOrder: Prisma.SortOrder;
  // Язык названий, по которым сортируют
  locale?: Locale;
};

type LabelPage = {
  skip: number;
  take: number;
};

type LabelMetricsRow = {
  total: number;
  visible: number;
  hidden: number;
};

const ORDER_BY = {
  position: (order) => ({ position: order }),
  name: (order, locale) => orderByLocalized("name", order, locale),
  createdAt: (order) => ({ createdAt: order }),
  updatedAt: (order) => ({ updatedAt: order }),
} satisfies Record<LabelSortField, (order: Prisma.SortOrder, locale?: Locale) => Prisma.LabelOrderByWithRelationInput>;

@Injectable()
export class LabelRepository {
  constructor(private readonly prisma: PrismaService) {}

  transaction<T>(callback: (client: DatabaseClient) => Promise<T>) {
    return this.prisma.$transaction(callback);
  }

  findPage({ search, ...flags }: LabelFilter, sort: LabelSort, page: LabelPage) {
    const where: Prisma.LabelWhereInput = { AND: [flags, containsAny(SEARCH_FIELDS, search)] };

    return this.prisma.$transaction([
      this.prisma.label.findMany({
        where,
        orderBy: toStableOrderBy(ORDER_BY[sort.sortBy](sort.sortOrder, sort.locale)),
        ...page,
      }),
      this.prisma.label.count({ where }),
    ]);
  }

  // Все счётчики одним запросом: база далеко, каждое обращение стоит сотни миллисекунд
  async countMetrics() {
    const [row] = await this.prisma.$queryRaw<LabelMetricsRow[]>`
      SELECT
        count(*)::int AS total,
        count(*) FILTER (WHERE "isEnabled")::int AS visible,
        count(*) FILTER (WHERE NOT "isEnabled")::int AS hidden
      FROM "Label"
    `;
    return row;
  }

  // Все метки без порций: из них выбирает продукт
  findOptions() {
    return this.prisma.label.findMany({
      select: { id: true, nameKk: true, nameRu: true, nameEn: true, emoji: true, color: true, isEnabled: true },
      orderBy: toStableOrderBy(ORDER_BY.position("asc")),
    });
  }

  findById(id: string) {
    return this.prisma.label.findUnique({ where: { id } });
  }

  findIds(ids: string[], client: DatabaseClient = this.prisma) {
    return client.label.findMany({ where: { id: { in: ids } }, select: { id: true } });
  }

  async getNextPosition() {
    const { _max } = await this.prisma.label.aggregate({ _max: { position: true } });
    return toNextPosition(_max.position);
  }

  create(data: Prisma.LabelUncheckedCreateInput) {
    return this.prisma.label.create({ data });
  }

  update(id: string, data: Prisma.LabelUncheckedUpdateInput) {
    return this.prisma.label.update({ where: { id }, data });
  }

  updateMany(ids: string[], data: Prisma.LabelUpdateManyMutationInput, client: DatabaseClient = this.prisma) {
    return client.label.updateMany({ where: { id: { in: ids } }, data });
  }

  deleteMany(ids: string[], client: DatabaseClient = this.prisma) {
    return client.label.deleteMany({ where: { id: { in: ids } } });
  }
}

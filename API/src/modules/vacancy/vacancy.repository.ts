import { Injectable } from "@nestjs/common";
import {
  containsAny,
  Prisma,
  PrismaService,
  toNextPosition,
  type DatabaseClient,
  type EmploymentType,
} from "@/shared/database";
import { localizedFields, orderByLocalized, type Locale } from "@/shared/i18n";
import { toStableOrderBy } from "@/shared/pagination";
import type { VacancySortField } from "./dto/vacancy-list-query.dto";

const SEARCH_FIELDS = [...localizedFields("name"), "slug"] as const;

export type VacancyFilter = {
  search?: string;
  isEnabled?: boolean;
  employmentType?: EmploymentType;
};

export type VacancySort = {
  sortBy: VacancySortField;
  sortOrder: Prisma.SortOrder;
  // Язык названий, по которым сортируют
  locale?: Locale;
};

type VacancyPage = {
  skip: number;
  take: number;
};

type VacancyMetricsRow = {
  total: number;
  visible: number;
  hidden: number;
};

const ORDER_BY = {
  position: (order) => ({ position: order }),
  name: (order, locale) => orderByLocalized("name", order, locale),
  createdAt: (order) => ({ createdAt: order }),
  updatedAt: (order) => ({ updatedAt: order }),
} satisfies Record<VacancySortField, (order: Prisma.SortOrder, locale?: Locale) => Prisma.VacancyOrderByWithRelationInput>;

@Injectable()
export class VacancyRepository {
  constructor(private readonly prisma: PrismaService) {}

  transaction<T>(callback: (client: DatabaseClient) => Promise<T>) {
    return this.prisma.$transaction(callback);
  }

  findPage({ search, ...fields }: VacancyFilter, sort: VacancySort, page: VacancyPage) {
    const where: Prisma.VacancyWhereInput = { AND: [fields, containsAny(SEARCH_FIELDS, search)] };

    return this.prisma.$transaction([
      this.prisma.vacancy.findMany({
        where,
        orderBy: toStableOrderBy(ORDER_BY[sort.sortBy](sort.sortOrder, sort.locale)),
        ...page,
      }),
      this.prisma.vacancy.count({ where }),
    ]);
  }

  findVisible() {
    return this.prisma.vacancy.findMany({
      where: { isEnabled: true },
      orderBy: toStableOrderBy(ORDER_BY.position("asc")),
    });
  }

  findVisibleByKey(key: string) {
    return this.prisma.vacancy.findFirst({ where: { isEnabled: true, OR: [{ id: key }, { slug: key }] } });
  }

  // Все счётчики одним запросом: база далеко, каждое обращение стоит сотни миллисекунд
  async countMetrics() {
    const [row] = await this.prisma.$queryRaw<VacancyMetricsRow[]>`
      SELECT
        count(*)::int AS total,
        count(*) FILTER (WHERE "isEnabled")::int AS visible,
        count(*) FILTER (WHERE NOT "isEnabled")::int AS hidden
      FROM "Vacancy"
    `;
    return row;
  }

  findById(id: string) {
    return this.prisma.vacancy.findUnique({ where: { id } });
  }

  findIds(ids: string[], client: DatabaseClient) {
    return client.vacancy.findMany({ where: { id: { in: ids } }, select: { id: true } });
  }

  async existsBySlug(slug: string, exceptId?: string) {
    return (await this.prisma.vacancy.count({ where: { slug, id: { not: exceptId } } })) > 0;
  }

  async getNextPosition() {
    const { _max } = await this.prisma.vacancy.aggregate({ _max: { position: true } });
    return toNextPosition(_max.position);
  }

  create(data: Prisma.VacancyUncheckedCreateInput) {
    return this.prisma.vacancy.create({ data });
  }

  update(id: string, data: Prisma.VacancyUncheckedUpdateInput) {
    return this.prisma.vacancy.update({ where: { id }, data });
  }

  updateMany(ids: string[], data: Prisma.VacancyUpdateManyMutationInput, client: DatabaseClient) {
    return client.vacancy.updateMany({ where: { id: { in: ids } }, data });
  }

  deleteMany(ids: string[], client: DatabaseClient) {
    return client.vacancy.deleteMany({ where: { id: { in: ids } } });
  }
}

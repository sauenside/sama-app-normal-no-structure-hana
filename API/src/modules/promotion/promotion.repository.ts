import { Injectable } from "@nestjs/common";
import { nanoid } from "nanoid";
import { PICTURE_REF } from "@/modules/picture";
import { PRODUCT_REF } from "@/modules/product";
import {
  containsAny,
  POSITION_ASC,
  Prisma,
  PrismaService,
  toNextPosition,
  type DatabaseClient,
  type DiscountType,
} from "@/shared/database";
import { localizedFields, orderByLocalized, type Locale } from "@/shared/i18n";
import { toStableOrderBy } from "@/shared/pagination";
import type { PromotionSortField } from "./dto/promotion-list-query.dto";
import { toPhaseWhere, toVisiblePromotionWhere, type PromotionPhase } from "./promotion.phase";

const SEARCH_FIELDS = [...localizedFields("name"), "slug"] as const;

export type PromotionFilter = {
  search?: string;
  isActive?: boolean;
  isEnabled?: boolean;
  phase?: PromotionPhase;
  discountType?: DiscountType;
};

export type PromotionSort = {
  sortBy: PromotionSortField;
  sortOrder: Prisma.SortOrder;
  // Язык названий, по которым сортируют
  locale?: Locale;
};

type PromotionPage = {
  skip: number;
  take: number;
};

type PromotionMetricsRow = {
  total: number;
  available: number;
  unavailable: number;
  hidden: number;
  scheduled: number;
  running: number;
  ended: number;
};

const ORDER_BY = {
  position: (order) => ({ position: order }),
  name: (order, locale) => orderByLocalized("name", order, locale),
  // Без даты начала акция действует сразу, поэтому она раньше всех
  startsAt: (order) => ({ startsAt: { sort: order, nulls: order === "asc" ? "first" : "last" } }),
  createdAt: (order) => ({ createdAt: order }),
  updatedAt: (order) => ({ updatedAt: order }),
} satisfies Record<PromotionSortField, (order: Prisma.SortOrder, locale?: Locale) => Prisma.PromotionOrderByWithRelationInput>;

const WITH_PICTURE = { picture: PICTURE_REF } satisfies Prisma.PromotionInclude;

const DETAIL = {
  ...WITH_PICTURE,
  products: {
    select: { product: PRODUCT_REF },
    orderBy: [{ product: { position: "asc" } }, { productId: "asc" }],
  },
} satisfies Prisma.PromotionInclude;

@Injectable()
export class PromotionRepository {
  constructor(private readonly prisma: PrismaService) {}

  transaction<T>(callback: (client: DatabaseClient) => Promise<T>) {
    return this.prisma.$transaction(callback);
  }

  findPage({ search, phase, ...fields }: PromotionFilter, sort: PromotionSort, page: PromotionPage, now: Date) {
    const where: Prisma.PromotionWhereInput = {
      AND: [fields, phase ? toPhaseWhere(phase, now) : {}, containsAny(SEARCH_FIELDS, search)],
    };

    return this.prisma.$transaction([
      this.prisma.promotion.findMany({
        where,
        orderBy: toStableOrderBy(ORDER_BY[sort.sortBy](sort.sortOrder, sort.locale)),
        include: WITH_PICTURE,
        ...page,
      }),
      this.prisma.promotion.count({ where }),
    ]);
  }

  // Все счётчики одним запросом: база далеко, каждое обращение стоит сотни миллисекунд.
  // Условия по датам те же, что в promotion.phase.ts
  async countMetrics(now: Date) {
    const [row] = await this.prisma.$queryRaw<PromotionMetricsRow[]>`
      SELECT
        count(*)::int AS total,
        count(*) FILTER (WHERE "isEnabled" AND "isActive")::int AS available,
        count(*) FILTER (WHERE "isEnabled" AND NOT "isActive")::int AS unavailable,
        count(*) FILTER (WHERE NOT "isEnabled")::int AS hidden,
        count(*) FILTER (WHERE "startsAt" > ${now})::int AS scheduled,
        count(*) FILTER (
          WHERE ("startsAt" IS NULL OR "startsAt" <= ${now}) AND ("endsAt" IS NULL OR "endsAt" > ${now})
        )::int AS running,
        count(*) FILTER (WHERE "endsAt" <= ${now})::int AS ended
      FROM "Promotion"
    `;
    return row;
  }

  findById(id: string) {
    return this.prisma.promotion.findUnique({ where: { id }, include: DETAIL });
  }

  findIds(ids: string[], client: DatabaseClient = this.prisma) {
    return client.promotion.findMany({ where: { id: { in: ids } }, select: { id: true } });
  }

  countProducts(ids: string[]) {
    return this.prisma.product.count({ where: { id: { in: ids } } });
  }

  async existsBySlug(slug: string, exceptId?: string) {
    return (await this.prisma.promotion.count({ where: { slug, id: { not: exceptId } } })) > 0;
  }

  async getNextPosition() {
    const { _max } = await this.prisma.promotion.aggregate({ _max: { position: true } });
    return toNextPosition(_max.position);
  }

  async create(data: Omit<Prisma.PromotionUncheckedCreateInput, "id">, productIds: string[]) {
    const id = nanoid();
    await this.prisma.$transaction([
      this.prisma.promotion.create({ data: { ...data, id } }),
      this.addProducts(id, productIds),
    ]);
    return this.getById(id);
  }

  // Список продуктов заменяется целиком двумя запросами при любом их числе
  async update(id: string, data: Prisma.PromotionUncheckedUpdateInput, productIds?: string[]) {
    const updating = this.prisma.promotion.update({ where: { id }, data: { ...data, updatedAt: new Date() } });

    if (productIds) {
      await this.prisma.$transaction([
        updating,
        this.prisma.productPromotion.deleteMany({ where: { promotionId: id, productId: { notIn: productIds } } }),
        this.addProducts(id, productIds),
      ]);
    } else {
      await updating;
    }
    return this.getById(id);
  }

  updateMany(ids: string[], data: Prisma.PromotionUpdateManyMutationInput, client: DatabaseClient = this.prisma) {
    return client.promotion.updateMany({ where: { id: { in: ids } }, data });
  }

  deleteMany(ids: string[], client: DatabaseClient = this.prisma) {
    return client.promotion.deleteMany({ where: { id: { in: ids } } });
  }

  findVisible(now: Date) {
    return this.prisma.promotion.findMany({
      where: toVisiblePromotionWhere(now),
      include: WITH_PICTURE,
      orderBy: toStableOrderBy(POSITION_ASC),
    });
  }

  findVisibleByKey(key: string, now: Date) {
    return this.prisma.promotion.findFirst({
      where: { AND: [toVisiblePromotionWhere(now), { OR: [{ id: key }, { slug: key }] }] },
      include: WITH_PICTURE,
    });
  }

  private getById(id: string) {
    return this.prisma.promotion.findUniqueOrThrow({ where: { id }, include: DETAIL });
  }

  private addProducts(promotionId: string, productIds: string[]) {
    return this.prisma.productPromotion.createMany({
      data: productIds.map((productId) => ({ productId, promotionId })),
      skipDuplicates: true,
    });
  }
}

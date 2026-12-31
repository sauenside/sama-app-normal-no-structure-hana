import { Injectable } from "@nestjs/common";
import { nanoid } from "nanoid";
import {
  containsAny,
  POSITION_ASC,
  Prisma,
  PrismaService,
  toNextPosition,
  type DatabaseClient,
} from "@/shared/database";
import { localizedFields, orderByLocalized, type Locale } from "@/shared/i18n";
import { toStableOrderBy } from "@/shared/pagination";
import type { ModifierSortField } from "./dto/modifier-list-query.dto";
import type { SavedOption } from "./dto/update-modifier.dto";

const SEARCH_FIELDS = [...localizedFields("name"), "note"] as const;

export type ModifierFilter = {
  search?: string;
  isActive?: boolean;
  isEnabled?: boolean;
  isRequired?: boolean;
};

export type ModifierSort = {
  sortBy: ModifierSortField;
  sortOrder: Prisma.SortOrder;
  // Язык названий, по которым сортируют
  locale?: Locale;
};

type ModifierPage = {
  skip: number;
  take: number;
};

type ModifierMetricsRow = {
  total: number;
  available: number;
  unavailable: number;
  hidden: number;
  required: number;
  optional: number;
};

const ORDER_BY = {
  position: (order) => ({ position: order }),
  name: (order, locale) => orderByLocalized("name", order, locale),
  createdAt: (order) => ({ createdAt: order }),
  updatedAt: (order) => ({ updatedAt: order }),
} satisfies Record<ModifierSortField, (order: Prisma.SortOrder, locale?: Locale) => Prisma.ModifierOrderByWithRelationInput>;

const WITH_OPTIONS = {
  options: {
    orderBy: POSITION_ASC,
    omit: { modifierId: true, createdAt: true, updatedAt: true },
  },
} satisfies Prisma.ModifierInclude;

@Injectable()
export class ModifierRepository {
  constructor(private readonly prisma: PrismaService) {}

  transaction<T>(callback: (client: DatabaseClient) => Promise<T>) {
    return this.prisma.$transaction(callback);
  }

  findPage({ search, ...flags }: ModifierFilter, sort: ModifierSort, page: ModifierPage) {
    const where: Prisma.ModifierWhereInput = { AND: [flags, containsAny(SEARCH_FIELDS, search)] };

    return this.prisma.$transaction([
      this.prisma.modifier.findMany({
        where,
        orderBy: toStableOrderBy(ORDER_BY[sort.sortBy](sort.sortOrder, sort.locale)),
        include: { _count: { select: { options: true } } },
        ...page,
      }),
      this.prisma.modifier.count({ where }),
    ]);
  }

  // Все счётчики одним запросом: база далеко, каждое обращение стоит сотни миллисекунд
  async countMetrics() {
    const [row] = await this.prisma.$queryRaw<ModifierMetricsRow[]>`
      SELECT
        count(*)::int AS total,
        count(*) FILTER (WHERE "isEnabled" AND "isActive")::int AS available,
        count(*) FILTER (WHERE "isEnabled" AND NOT "isActive")::int AS unavailable,
        count(*) FILTER (WHERE NOT "isEnabled")::int AS hidden,
        count(*) FILTER (WHERE "isRequired")::int AS required,
        count(*) FILTER (WHERE NOT "isRequired")::int AS optional
      FROM "Modifier"
    `;
    return row;
  }

  // Все модификаторы без порций: из них выбирает продукт
  findOptions() {
    return this.prisma.modifier.findMany({
      select: {
        id: true,
        nameKk: true,
        nameRu: true,
        nameEn: true,
        note: true,
        isRequired: true,
        maxSelect: true,
        isActive: true,
        isEnabled: true,
        options: { select: { nameKk: true, nameRu: true, nameEn: true }, orderBy: POSITION_ASC },
      },
      orderBy: toStableOrderBy(ORDER_BY.position("asc")),
    });
  }

  findById(id: string) {
    return this.prisma.modifier.findUnique({ where: { id }, include: WITH_OPTIONS });
  }

  findIds(ids: string[], client: DatabaseClient = this.prisma) {
    return client.modifier.findMany({ where: { id: { in: ids } }, select: { id: true } });
  }

  findManyWithUsage(ids: string[], client: DatabaseClient = this.prisma) {
    return client.modifier.findMany({
      where: { id: { in: ids } },
      select: { id: true, _count: { select: { products: true } } },
    });
  }

  countComponents(ids: string[]) {
    return this.prisma.component.count({ where: { id: { in: ids } } });
  }

  async getNextPosition(client: DatabaseClient = this.prisma) {
    const { _max } = await client.modifier.aggregate({ _max: { position: true } });
    return toNextPosition(_max.position);
  }

  create(
    data: Omit<Prisma.ModifierUncheckedCreateInput, "options">,
    options: Omit<SavedOption, "id">[],
    client: DatabaseClient = this.prisma,
  ) {
    return client.modifier.create({
      data: {
        ...data,
        options: { createMany: { data: options.map((option, index) => ({ ...option, position: index + 1 })) } },
      },
      include: WITH_OPTIONS,
    });
  }

  // Варианты заменяются тремя запросами в одном пакете при любом их числе: по запросу на вариант было бы долго,
  // база далеко. Принадлежность id модификатору проверяет сервис
  async update(id: string, data: Prisma.ModifierUncheckedUpdateInput, options?: SavedOption[]) {
    const saving = this.prisma.modifier.update({ where: { id }, data, include: WITH_OPTIONS });
    if (!options) return saving;

    const rows = options.map((option, index) => ({ ...option, id: option.id ?? nanoid(), position: index + 1 }));

    const [, , modifier] = await this.prisma.$transaction([
      this.prisma.modifierOption.deleteMany({
        where: { modifierId: id, id: { notIn: rows.map((row) => row.id) } },
      }),
      this.prisma.$executeRaw`
        INSERT INTO "ModifierOption" (
          "id", "modifierId", "nameKk", "nameRu", "nameEn",
          "componentId", "price", "isDefault", "isActive", "isEnabled", "position", "updatedAt"
        )
        VALUES ${Prisma.join(
          rows.map(
            (row) => Prisma.sql`(
              ${row.id}, ${id}, ${row.nameKk}, ${row.nameRu}, ${row.nameEn},
              ${row.componentId}, ${row.price}, ${row.isDefault}, ${row.isActive}, ${row.isEnabled}, ${row.position}, now()
            )`,
          ),
        )}
        ON CONFLICT ("id") DO UPDATE SET
          "nameKk" = EXCLUDED."nameKk",
          "nameRu" = EXCLUDED."nameRu",
          "nameEn" = EXCLUDED."nameEn",
          "componentId" = EXCLUDED."componentId",
          "price" = EXCLUDED."price",
          "isDefault" = EXCLUDED."isDefault",
          "isActive" = EXCLUDED."isActive",
          "isEnabled" = EXCLUDED."isEnabled",
          "position" = EXCLUDED."position",
          "updatedAt" = EXCLUDED."updatedAt"
      `,
      saving,
    ]);
    return modifier;
  }

  updateMany(ids: string[], data: Prisma.ModifierUpdateManyMutationInput, client: DatabaseClient = this.prisma) {
    return client.modifier.updateMany({ where: { id: { in: ids } }, data });
  }

  deleteMany(ids: string[], client: DatabaseClient = this.prisma) {
    return client.modifier.deleteMany({ where: { id: { in: ids } } });
  }
}

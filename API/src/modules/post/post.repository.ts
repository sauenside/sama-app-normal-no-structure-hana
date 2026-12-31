import { Injectable } from "@nestjs/common";
import { nanoid } from "nanoid";
import { PICTURE_REF } from "@/modules/picture";
import { containsAny, POSITION_ASC, Prisma, PrismaService, type DatabaseClient } from "@/shared/database";
import { localizedFields, orderByLocalized, type Locale } from "@/shared/i18n";
import { toStableOrderBy } from "@/shared/pagination";
import type { PostSortField } from "./dto/post-list-query.dto";

const SEARCH_FIELDS = [...localizedFields("title"), "slug"] as const;

export type PostFilter = {
  search?: string;
  isListed?: boolean;
  isEnabled?: boolean;
};

export type PostSort = {
  sortBy: PostSortField;
  sortOrder: Prisma.SortOrder;
  // Язык названий, по которым сортируют
  locale?: Locale;
};

type PostPage = {
  skip: number;
  take: number;
};

type PostMetricsRow = {
  total: number;
  visible: number;
  hidden: number;
  listed: number;
  unlisted: number;
};

const ORDER_BY = {
  publishedAt: (order) => ({ publishedAt: order }),
  title: (order, locale) => orderByLocalized("title", order, locale),
  createdAt: (order) => ({ createdAt: order }),
  updatedAt: (order) => ({ updatedAt: order }),
} satisfies Record<PostSortField, (order: Prisma.SortOrder, locale?: Locale) => Prisma.PostOrderByWithRelationInput>;

const WITH_PICTURES = {
  pictures: { select: { picture: PICTURE_REF }, orderBy: POSITION_ASC },
} satisfies Prisma.PostInclude;

// Списку хватает обложки
const WITH_COVER = {
  pictures: { ...WITH_PICTURES.pictures, take: 1 },
} satisfies Prisma.PostInclude;

@Injectable()
export class PostRepository {
  constructor(private readonly prisma: PrismaService) {}

  transaction<T>(callback: (client: DatabaseClient) => Promise<T>) {
    return this.prisma.$transaction(callback);
  }

  findPage({ search, ...flags }: PostFilter, sort: PostSort, page: PostPage) {
    const where: Prisma.PostWhereInput = { AND: [flags, containsAny(SEARCH_FIELDS, search)] };
    return this.findPageWhere(where, ORDER_BY[sort.sortBy](sort.sortOrder, sort.locale), page);
  }

  // Новости сайта: показанные, и чья дата уже наступила
  findNews(now: Date, page: PostPage) {
    return this.findPageWhere(
      { isEnabled: true, isListed: true, publishedAt: { lte: now } },
      ORDER_BY.publishedAt("desc"),
      page,
    );
  }

  // По ссылке или QR-коду открывается и то, чего нет в новостях; дата важна только для новости
  findVisibleByKey(key: string, now: Date) {
    return this.prisma.post.findFirst({
      where: {
        isEnabled: true,
        AND: [{ OR: [{ id: key }, { slug: key }] }, { OR: [{ isListed: false }, { publishedAt: { lte: now } }] }],
      },
      include: WITH_PICTURES,
    });
  }

  // Все счётчики одним запросом: база далеко, каждое обращение стоит сотни миллисекунд
  async countMetrics() {
    const [row] = await this.prisma.$queryRaw<PostMetricsRow[]>`
      SELECT
        count(*)::int AS total,
        count(*) FILTER (WHERE "isEnabled")::int AS visible,
        count(*) FILTER (WHERE NOT "isEnabled")::int AS hidden,
        count(*) FILTER (WHERE "isListed")::int AS listed,
        count(*) FILTER (WHERE NOT "isListed")::int AS unlisted
      FROM "Post"
    `;
    return row;
  }

  findById(id: string) {
    return this.prisma.post.findUnique({ where: { id }, include: WITH_PICTURES });
  }

  findIds(ids: string[], client: DatabaseClient) {
    return client.post.findMany({ where: { id: { in: ids } }, select: { id: true } });
  }

  async existsBySlug(slug: string, exceptId?: string) {
    return (await this.prisma.post.count({ where: { slug, id: { not: exceptId } } })) > 0;
  }

  async create(data: Omit<Prisma.PostUncheckedCreateInput, "id">, pictureIds: string[]) {
    const id = nanoid();
    await this.prisma.$transaction([this.prisma.post.create({ data: { ...data, id } }), this.addPictures(id, pictureIds)]);
    return this.getById(id);
  }

  // Галерея заменяется целиком двумя запросами при любом числе фото
  async update(id: string, data: Prisma.PostUncheckedUpdateInput, pictureIds?: string[]) {
    const updating = this.prisma.post.update({ where: { id }, data: { ...data, updatedAt: new Date() } });

    if (pictureIds) {
      await this.prisma.$transaction([
        updating,
        this.prisma.postPicture.deleteMany({ where: { postId: id } }),
        this.addPictures(id, pictureIds),
      ]);
    } else {
      await updating;
    }
    return this.getById(id);
  }

  updateMany(ids: string[], data: Prisma.PostUpdateManyMutationInput, client: DatabaseClient) {
    return client.post.updateMany({ where: { id: { in: ids } }, data });
  }

  deleteMany(ids: string[], client: DatabaseClient) {
    return client.post.deleteMany({ where: { id: { in: ids } } });
  }

  private findPageWhere(where: Prisma.PostWhereInput, orderBy: Prisma.PostOrderByWithRelationInput, page: PostPage) {
    return this.prisma.$transaction([
      this.prisma.post.findMany({ where, orderBy: toStableOrderBy(orderBy), include: WITH_COVER, ...page }),
      this.prisma.post.count({ where }),
    ]);
  }

  private getById(id: string) {
    return this.prisma.post.findUniqueOrThrow({ where: { id }, include: WITH_PICTURES });
  }

  private addPictures(postId: string, pictureIds: string[]) {
    return this.prisma.postPicture.createMany({
      data: pictureIds.map((pictureId, index) => ({ postId, pictureId, position: index + 1 })),
    });
  }
}

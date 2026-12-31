import { Injectable } from "@nestjs/common";
import { PictureService } from "@/modules/picture";
import { SettingsService } from "@/modules/settings";
import type { BulkIdsDto, BulkVisibilityDto } from "@/shared/dto";
import { assertAllFound } from "@/shared/errors";
import { assertLocalizedFilled, type Locale } from "@/shared/i18n";
import { toCursorPage, toPrismaPage } from "@/shared/pagination";
import type { CreatePostDto } from "./dto/create-post.dto";
import type { PostListQuery } from "./dto/post-list-query.dto";
import type { UpdatePostDto } from "./dto/update-post.dto";
import type { VisiblePostQuery } from "./dto/visible-post-query.dto";
import { PostError } from "./post.errors";
import { toClientPost, toClientPostListItem, toSecretPost, toSecretPostListItem } from "./post.mapper";
import { PostRepository } from "./post.repository";

const isSameGallery = (changed: string[], saved: string[]) =>
  changed.length === saved.length && changed.every((id, index) => id === saved[index]);

@Injectable()
export class PostService {
  constructor(
    private readonly postRepository: PostRepository,
    private readonly pictureService: PictureService,
    private readonly settingsService: SettingsService,
  ) {}

  async list(query: PostListQuery) {
    const { search, isListed, isEnabled, sortBy, sortOrder, locale } = query;
    const [rows, total] = await this.postRepository.findPage(
      { search, isListed, isEnabled },
      { sortBy, sortOrder, locale },
      toPrismaPage(query),
    );
    return toCursorPage(rows.map((row) => toSecretPostListItem(row, this.pictureService.toView)), total, query);
  }

  async getMetrics() {
    const { total, visible, hidden, listed, unlisted } = await this.postRepository.countMetrics();
    return { total, status: { visible, hidden }, place: { listed, unlisted } };
  }

  async getById(id: string) {
    return toSecretPost(await this.getExisting(id), this.pictureService.toView);
  }

  // Проверки идут параллельно и без транзакции: база далеко, по очереди они заняли бы несколько секунд
  async create({ pictureIds = [], ...dto }: CreatePostDto) {
    await Promise.all([
      this.assertSlugAvailable(dto.slug),
      this.pictureService.assertAllReady(pictureIds, "pictureIds"),
    ]);
    assertLocalizedFilled(dto, "title");

    return toSecretPost(await this.postRepository.create(dto, pictureIds), this.pictureService.toView);
  }

  async update(id: string, { pictureIds, ...dto }: UpdatePostDto) {
    const [post] = await Promise.all([
      this.getExisting(id),
      dto.slug !== undefined && this.assertSlugAvailable(dto.slug, id),
      pictureIds && this.pictureService.assertAllReady(pictureIds, "pictureIds"),
    ]);
    assertLocalizedFilled({ ...post, ...dto }, "title");

    // Форма присылает фото при каждом сохранении; та же галерея записи не требует
    const savedPictureIds = post.pictures.map(({ picture }) => picture.id);
    const changedPictureIds = pictureIds && !isSameGallery(pictureIds, savedPictureIds) ? pictureIds : undefined;
    return toSecretPost(await this.postRepository.update(id, dto, changedPictureIds), this.pictureService.toView);
  }

  bulkUpdate({ ids, isEnabled }: BulkVisibilityDto) {
    return this.postRepository.transaction(async (client) => {
      assertAllFound(ids, await this.postRepository.findIds(ids, client), PostError.notFound);
      const { count } = await this.postRepository.updateMany(ids, { isEnabled }, client);
      return { count };
    });
  }

  bulkDelete({ ids }: BulkIdsDto) {
    return this.postRepository.transaction(async (client) => {
      assertAllFound(ids, await this.postRepository.findIds(ids, client), PostError.notFound);
      const { count } = await this.postRepository.deleteMany(ids, client);
      return { count };
    });
  }

  async listNews(query: VisiblePostQuery) {
    const [locale, [rows, total]] = await Promise.all([
      this.settingsService.resolveLocale(query.locale),
      this.postRepository.findNews(new Date(), toPrismaPage(query)),
    ]);
    return toCursorPage(rows.map((row) => toClientPostListItem(row, locale, this.pictureService.toView)), total, query);
  }

  async getVisibleByKey(key: string, requested?: Locale) {
    const [locale, post] = await Promise.all([
      this.settingsService.resolveLocale(requested),
      this.postRepository.findVisibleByKey(key, new Date()),
    ]);
    if (!post) throw PostError.notFound();
    return toClientPost(post, locale, this.pictureService.toView);
  }

  private async getExisting(id: string) {
    const post = await this.postRepository.findById(id);
    if (!post) throw PostError.notFound();
    return post;
  }

  private async assertSlugAvailable(slug: string, exceptId?: string) {
    if (await this.postRepository.existsBySlug(slug, exceptId)) throw PostError.slugTaken();
  }
}

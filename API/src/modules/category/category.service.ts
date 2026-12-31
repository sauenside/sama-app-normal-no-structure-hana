import { Injectable } from "@nestjs/common";
import { PictureService } from "@/modules/picture";
import { SettingsService } from "@/modules/settings";
import { matchesAny, type Category, type DatabaseClient, type Prisma } from "@/shared/database";
import type { BulkFlagsDto, BulkIdsDto } from "@/shared/dto";
import { assertAllFound } from "@/shared/errors";
import { assertLocalizedFilled, type Locale } from "@/shared/i18n";
import { resolveMedia } from "@/shared/media";
import { toCursorPage, toPrismaPage } from "@/shared/pagination";
import { CategoryError } from "./category.errors";
import {
  toCategoryRoot,
  toClientCategory,
  toSecretCategory,
  toSecretCategoryDetail,
  toSecretFlatCategory,
  type CategoryDetail,
} from "./category.mapper";
import { CATEGORY_SEARCH_FIELDS, CategoryRepository } from "./category.repository";
import type { CategoryListQuery } from "./dto/category-list-query.dto";
import type { CreateCategoryDto } from "./dto/create-category.dto";
import type { UpdateCategoryDto } from "./dto/update-category.dto";

const matchesSearch = (category: Pick<Category, (typeof CATEGORY_SEARCH_FIELDS)[number]>, search: string) => matchesAny(category, CATEGORY_SEARCH_FIELDS, search);

const toRefs = (ids: string[]) => ids.map((id) => ({ id }));

@Injectable()
export class CategoryService {
  constructor(
    private readonly categoryRepository: CategoryRepository,
    private readonly pictureService: PictureService,
    private readonly settingsService: SettingsService,
  ) {}

  async list(query: CategoryListQuery) {
    const { view, search, parentId, isActive, isEnabled, mediaType, hasProducts, sortBy, sortOrder, locale } = query;
    const filter = { search, parentId, isActive, isEnabled, mediaType, hasProducts };
    const sort = { sortBy, sortOrder, locale };

    if (view === "flat") {
      const [rows, total] = await this.categoryRepository.findFlatPage(filter, sort, toPrismaPage(query));
      const items = rows.map((row) => toSecretFlatCategory(row, this.pictureService.toView));
      return toCursorPage(items, total, query);
    }

    const [sections, total] = await this.categoryRepository.findTreePage(filter, sort, toPrismaPage(query));

    // Лишние подкатегории убираются после счёта: число продуктов у раздела от поиска не зависит
    const items = sections.map((section) => {
      const item = toSecretCategory(section, this.pictureService.toView);
      return search && !matchesSearch(section, search)
        ? { ...item, children: item.children.filter((child) => matchesSearch(child, search)) }
        : item;
    });

    return toCursorPage(items, total, query);
  }

  async getMetrics() {
    const { total, roots, available, unavailable, hidden, emoji, picture, none } =
      await this.categoryRepository.countMetrics();
    return { total, roots, status: { available, unavailable, hidden }, media: { emoji, picture, none } };
  }

  async listRoots() {
    return (await this.categoryRepository.findRoots()).map(toCategoryRoot);
  }

  async getById(id: string) {
    return this.toSecret(await this.getExisting(id));
  }

  async create({ attributeIds = [], ...dto }: CreateCategoryDto) {
    assertLocalizedFilled(dto, "name");
    const category = await this.categoryRepository.transaction(async (client) => {
      const parentId = dto.parentId ?? null;
      if (parentId) await this.assertParentAvailable(parentId, client);
      await this.assertAttributesExist(attributeIds, client);

      const media = resolveMedia(dto);
      if (media.pictureId) await this.pictureService.assertReady(media.pictureId, "pictureId", client);

      return this.categoryRepository.create(
        {
          ...dto,
          ...media,
          parentId,
          attributes: { connect: toRefs(attributeIds) },
          position: dto.position ?? (await this.categoryRepository.getNextPosition(parentId, client)),
        },
        client,
      );
    });
    return this.toSecret(category);
  }

  async update(id: string, { attributeIds, ...dto }: UpdateCategoryDto) {
    const category = await this.categoryRepository.transaction(async (client) => {
      const category = await this.getExisting(id, client);
      assertLocalizedFilled({ ...category, ...dto }, "name");

      const media = resolveMedia(dto, category);
      if (media.pictureId && media.pictureId !== category.pictureId) {
        await this.pictureService.assertReady(media.pictureId, "pictureId", client);
      }

      if (attributeIds) await this.assertAttributesExist(attributeIds, client);

      const data: Prisma.CategoryUncheckedUpdateInput = {
        ...dto,
        ...media,
        attributes: attributeIds && { set: toRefs(attributeIds) },
      };

      if (dto.parentId !== undefined && dto.parentId !== category.parentId) {
        await this.assertCanMove(category, dto.parentId, client);
        data.position = dto.position ?? (await this.categoryRepository.getNextPosition(dto.parentId, client));
      }

      return this.categoryRepository.update(id, data, client);
    });
    return this.toSecret(category);
  }

  bulkUpdate({ ids, isActive, isEnabled }: BulkFlagsDto) {
    return this.categoryRepository.transaction(async (client) => {
      assertAllFound(ids, await this.categoryRepository.findIds(ids, client), CategoryError.notFound);
      const { count } = await this.categoryRepository.updateMany(ids, { isActive, isEnabled }, client);
      return { count };
    });
  }

  bulkDelete({ ids }: BulkIdsDto) {
    return this.categoryRepository.transaction(async (client) => {
      const categories = await this.categoryRepository.findManyWithUsage(ids, client);
      assertAllFound(ids, categories, CategoryError.notFound);

      const parentIds = categories.filter(({ _count }) => _count.children > 0).map(({ id }) => id);
      if (parentIds.length > 0) throw CategoryError.hasChildren(parentIds);

      const usedIds = categories.filter(({ _count }) => _count.products > 0).map(({ id }) => id);
      if (usedIds.length > 0) throw CategoryError.hasProducts(usedIds);

      const { count } = await this.categoryRepository.deleteMany(ids, client);
      return { count };
    });
  }

  async listVisible(requested?: Locale) {
    const locale = await this.settingsService.resolveLocale(requested);
    const sections = await this.categoryRepository.findVisibleTree();
    return sections.map((section) => toClientCategory(section, locale, this.pictureService.toView));
  }

  private toSecret(category: CategoryDetail) {
    return toSecretCategoryDetail(category, this.pictureService.toView);
  }

  private async getExisting(id: string, client?: DatabaseClient) {
    const category = await this.categoryRepository.findById(id, client);
    if (!category) throw CategoryError.notFound();
    return category;
  }

  private async assertParentAvailable(parentId: string, client: DatabaseClient) {
    const parent = await this.categoryRepository.findHierarchyById(parentId, client);
    if (!parent) throw CategoryError.parentNotFound();
    if (parent.parentId) throw CategoryError.depthExceeded("subcategory cannot contain subcategories");
  }

  private async assertCanMove(category: CategoryDetail, parentId: string | null, client: DatabaseClient) {
    if (!parentId) return;
    if (parentId === category.id) throw CategoryError.selfParent();
    if (category.children.length > 0) {
      throw CategoryError.depthExceeded("category with subcategories cannot become a subcategory");
    }
    await this.assertParentAvailable(parentId, client);
  }

  private async assertAttributesExist(ids: string[], client: DatabaseClient) {
    if (ids.length === 0) return;
    if ((await this.categoryRepository.countAttributes(ids, client)) < ids.length) {
      throw CategoryError.attributeNotFound();
    }
  }
}

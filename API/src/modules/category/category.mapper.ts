import type { PictureRef, ToPictureView } from "@/modules/picture";
import type { Category } from "@/shared/database";
import { pickLocalized, pickLocalizedOrAny, type Locale } from "@/shared/i18n";
import { countProducts, type ProductsCount } from "./count-products";

type CategoryWithPicture = Category & { picture: PictureRef | null };

type SecretCategoryRow = CategoryWithPicture & { _count: { children: number; products: number } };

type ChildrenCounts = { children?: ProductsCount[] };

type CategoryParentRef = Pick<Category, "id" | "nameKk" | "nameRu" | "nameEn" | "isActive" | "isEnabled">;

export type CategoryTree = SecretCategoryRow & { children: SecretCategoryRow[] };

type AttributeRefs = { attributes: { id: string }[] };

export type CategoryDetail = CategoryTree & AttributeRefs;

export type CategoryFlatRow = SecretCategoryRow & ChildrenCounts & { parent: CategoryParentRef | null };

export type ClientCategoryTree = CategoryWithPicture & { children: CategoryWithPicture[] };

const toSecretCategoryFields = (
  { picture, _count, children, ...category }: SecretCategoryRow & ChildrenCounts,
  toPicture: ToPictureView,
) => ({
  ...category,
  picture: toPicture(picture),
  childrenCount: _count.children,
  productsCount: countProducts({ _count, children }),
});

export const toSecretCategory = (category: CategoryTree, toPicture: ToPictureView) => ({
  ...toSecretCategoryFields(category, toPicture),
  children: category.children.map((child) => toSecretCategoryFields(child, toPicture)),
});

const toAttributeIds = ({ attributes }: AttributeRefs) => attributes.map((attribute) => attribute.id);

// Одна категория для формы: ещё и её собственные атрибуты
export const toSecretCategoryDetail = ({ attributes, ...category }: CategoryDetail, toPicture: ToPictureView) => ({
  ...toSecretCategory(category, toPicture),
  attributeIds: toAttributeIds({ attributes }),
});

const toCategoryOption = <T extends AttributeRefs>({ attributes, ...category }: T) => ({
  ...category,
  attributeIds: toAttributeIds({ attributes }),
});

export const toCategoryRoot = <T extends AttributeRefs & { children: AttributeRefs[] }>({ children, ...root }: T) => ({
  ...toCategoryOption(root),
  children: children.map(toCategoryOption),
});

// Строка плоского списка: вместо детей — родитель для пути «Раздел ›»
export const toSecretFlatCategory = ({ parent, ...category }: CategoryFlatRow, toPicture: ToPictureView) => ({
  ...toSecretCategoryFields(category, toPicture),
  parent,
});

const toClientCategoryFields = (category: CategoryWithPicture, locale: Locale, toPicture: ToPictureView) => ({
  id: category.id,
  parentId: category.parentId,
  // Название на выключенном раньше языке могло остаться пустым
  name: pickLocalizedOrAny(category, "name", locale),
  description: pickLocalized(category, "description", locale),
  isActive: category.isActive,
  mediaType: category.mediaType,
  picture: toPicture(category.picture),
  emoji: category.emoji,
});

export const toClientCategory = (category: ClientCategoryTree, locale: Locale, toPicture: ToPictureView) => ({
  ...toClientCategoryFields(category, locale, toPicture),
  children: category.children.map((child) => toClientCategoryFields(child, locale, toPicture)),
});

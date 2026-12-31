import type { PictureRef, ToPictureView } from "@/modules/picture";
import type { Post } from "@/shared/database";
import { pickLocalized, pickLocalizedOrAny, type Locale } from "@/shared/i18n";

type PostRow = Post & { pictures: { picture: PictureRef }[] };

// Строка списка: вместо галереи обложка, текст не нужен
export const toSecretPostListItem = (
  { pictures, contentKk: _contentKk, contentRu: _contentRu, contentEn: _contentEn, ...post }: PostRow,
  toPicture: ToPictureView,
) => ({ ...post, cover: toPicture(pictures.at(0)?.picture ?? null) });

export const toSecretPost = ({ pictures, ...post }: PostRow, toPicture: ToPictureView) => ({
  ...post,
  pictures: pictures.map(({ picture }) => toPicture(picture)),
});

export const toClientPostListItem = (post: PostRow, locale: Locale, toPicture: ToPictureView) => ({
  id: post.id,
  slug: post.slug,
  // Заголовок на выключенном раньше языке мог остаться пустым
  title: pickLocalizedOrAny(post, "title", locale),
  cover: toPicture(post.pictures.at(0)?.picture ?? null),
  publishedAt: post.publishedAt,
});

export const toClientPost = (post: PostRow, locale: Locale, toPicture: ToPictureView) => ({
  ...toClientPostListItem(post, locale, toPicture),
  content: pickLocalized(post, "content", locale),
  isListed: post.isListed,
  pictures: post.pictures.map(({ picture }) => toPicture(picture)),
});

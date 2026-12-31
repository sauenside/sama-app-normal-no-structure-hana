import { requestAll, requestOne } from "@/shared/api/client";
import type { Locale } from "@/shared/config/locale";
import { remember } from "@/shared/lib/remember";
import { postListItemSchema, postSchema } from "../model/post.schema";

// Новости, свежие первыми
export const getPosts = (locale: Locale) =>
  remember(`posts:${locale}`, () => requestAll("/posts", postListItemSchema, { locale }));

// По адресу страницы или id из QR-кода; null — публикации нет или её скрыли
export const getPost = (key: string, locale: Locale) =>
  remember(`post:${locale}:${key}`, () => requestOne(`/posts/${encodeURIComponent(key)}`, postSchema, { locale }));

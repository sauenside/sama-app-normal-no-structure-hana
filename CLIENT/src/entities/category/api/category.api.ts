import { z } from "zod";
import { request } from "@/shared/api/client";
import type { Locale } from "@/shared/config/locale";
import { remember } from "@/shared/lib/remember";
import { categorySchema } from "../model/category.schema";

// Корневые категории с подкатегориями в том порядке, который задал админ
export const getCategories = (locale: Locale) =>
  remember(`categories:${locale}`, () => request("/categories", z.array(categorySchema), { locale }));

import { z } from "zod";
import { request } from "@/shared/api/client";
import type { Locale } from "@/shared/config/locale";
import { remember } from "@/shared/lib/remember";
import { businessSchema } from "../model/business.schema";

// Все показанные филиалы
export const getBusinesses = (locale: Locale) =>
  remember(`business:${locale}`, () => request("/business", z.array(businessSchema), { locale }));

// Филиал, которому принадлежит этот сайт; undefined — админ его ещё не завёл
export const getDefaultBusiness = async (locale: Locale) =>
  (await getBusinesses(locale)).find(({ isDefault }) => isDefault);

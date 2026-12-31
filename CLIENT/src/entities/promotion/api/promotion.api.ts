import { z } from "zod";
import { request, requestOne } from "@/shared/api/client";
import type { Locale } from "@/shared/config/locale";
import { remember } from "@/shared/lib/remember";
import { promotionSchema } from "../model/promotion.schema";

// Акции, которые идут сейчас
export const getPromotions = (locale: Locale) =>
  remember(`promotions:${locale}`, () => request("/promotions", z.array(promotionSchema), { locale }));

// По адресу страницы или id; null — акция закончилась
export const getPromotion = (key: string, locale: Locale) =>
  remember(`promotion:${locale}:${key}`, () =>
    requestOne(`/promotions/${encodeURIComponent(key)}`, promotionSchema, { locale }),
  );

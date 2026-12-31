import { z } from "zod";
import { reviewStatusSchema, type Review, type ReviewInput } from "@/entities/review";
import type { Locale } from "@/shared/config/locale";
import { createFieldRules } from "@/shared/lib/schemas";

// Та же граница проверяется на сервере
const REPLY_MAX = 2000;

export const createReviewFormSchema = (panelLocale: Locale) =>
  z.object({
    reply: createFieldRules(panelLocale).text(REPLY_MAX),
    status: reviewStatusSchema,
  });

export type ReviewFormValues = z.infer<ReturnType<typeof createReviewFormSchema>>;

export const toFormValues = ({ reply, status }: Review): ReviewFormValues => ({ reply: reply ?? "", status });

// Пустой ответ сервер хранит как null
export const toReviewInput = ({ reply, status }: ReviewFormValues): ReviewInput => ({
  reply: reply.trim() || null,
  status,
});

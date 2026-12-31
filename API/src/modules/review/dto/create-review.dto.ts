import { z } from "zod";
import { ReviewType } from "@/shared/database";
import { createZodDto, optionalTextSchema } from "@/shared/zod";
import { ratingSchema } from "./rating.schema";

// Обращение с сайта: статус и ответ отсюда задать нельзя
const createReviewSchema = z
  .strictObject({
    type: z.enum(ReviewType).default(ReviewType.REVIEW),
    authorName: z.string().trim().min(1).max(100),
    // Любая запись: «@aigul», ссылка или номер
    contact: optionalTextSchema(100),
    rating: ratingSchema.optional(),
    content: optionalTextSchema(2000),
    // Согласие на обработку персональных данных: без него обращение не принимаем
    isConsentGiven: z.literal(true),
  })
  .superRefine(({ type, rating, content }, context) => {
    const isReview = type === ReviewType.REVIEW;

    if (isReview && rating === undefined) {
      context.addIssue({ code: "custom", path: ["rating"], message: "required" });
    }
    if (!isReview && rating !== undefined) {
      context.addIssue({ code: "custom", path: ["rating"], message: "allowed only for a review" });
    }
    // Без текста непонятно, что предлагают или на что жалуются
    if (!isReview && !content) {
      context.addIssue({ code: "custom", path: ["content"], message: "required" });
    }
  })
  // Хранить нечего: раз обращение есть, согласие дано в день создания
  .transform(({ isConsentGiven, ...review }) => review);

export class CreateReviewDto extends createZodDto(createReviewSchema) {}

import { z } from "zod";
import { ReviewStatus } from "@/shared/database";
import { createZodDto, optionalTextSchema, requireAnyField } from "@/shared/zod";

// Слова и оценку покупателя изменить нельзя: только ответить, показать или скрыть
const updateReviewSchema = requireAnyField(
  z.strictObject({
    reply: optionalTextSchema(2000),
    status: z.enum(ReviewStatus).optional(),
  }),
);

export class UpdateReviewDto extends createZodDto(updateReviewSchema) {}

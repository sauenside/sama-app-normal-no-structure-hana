import { z } from "zod";
import { ReviewStatus, ReviewType } from "@/shared/database";
import { cursorQuerySchema, sortQueryShape } from "@/shared/pagination";
import { createZodDto, searchSchema } from "@/shared/zod";
import { ratingSchema } from "./rating.schema";

const REVIEW_SORT_FIELDS = ["createdAt", "rating", "updatedAt"] as const;

export type ReviewSortField = (typeof REVIEW_SORT_FIELDS)[number];

const reviewListQuerySchema = cursorQuerySchema.extend({
  search: searchSchema,
  // Сначала свежие
  ...sortQueryShape(REVIEW_SORT_FIELDS, "createdAt", "desc"),
  type: z.enum(ReviewType).optional(),
  status: z.enum(ReviewStatus).optional(),
  // В адресе число приходит строкой
  rating: z.coerce.number().pipe(ratingSchema).optional(),
});

export type ReviewListQuery = z.infer<typeof reviewListQuerySchema>;

export class ReviewListQueryDto extends createZodDto(reviewListQuerySchema) {}

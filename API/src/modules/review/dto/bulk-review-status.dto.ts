import { z } from "zod";
import { ReviewStatus } from "@/shared/database";
import { bulkIdsSchema } from "@/shared/dto";
import { createZodDto } from "@/shared/zod";

const bulkReviewStatusSchema = bulkIdsSchema.extend({ status: z.enum(ReviewStatus) });

export class BulkReviewStatusDto extends createZodDto(bulkReviewStatusSchema) {}

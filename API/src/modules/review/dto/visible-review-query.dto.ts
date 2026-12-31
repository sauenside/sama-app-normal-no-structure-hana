import { cursorQuerySchema } from "@/shared/pagination";
import { createZodDto } from "@/shared/zod";

export class VisibleReviewQueryDto extends createZodDto(cursorQuerySchema) {}

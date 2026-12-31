import { cursorQuerySchema } from "@/shared/pagination";
import { createZodDto } from "@/shared/zod";

export class BusinessListQueryDto extends createZodDto(cursorQuerySchema) {}

import type { z } from "zod";
import { localeQuerySchema } from "@/shared/i18n";
import { cursorQuerySchema } from "@/shared/pagination";
import { createZodDto } from "@/shared/zod";

const visiblePostQuerySchema = cursorQuerySchema.extend(localeQuerySchema.shape);

export type VisiblePostQuery = z.infer<typeof visiblePostQuerySchema>;

export class VisiblePostQueryDto extends createZodDto(visiblePostQuerySchema) {}

import type { z } from "zod";
import { localeQuerySchema } from "@/shared/i18n";
import { cursorQuerySchema, sortQueryShape } from "@/shared/pagination";
import { booleanFlagSchema, createZodDto, searchSchema } from "@/shared/zod";

const LABEL_SORT_FIELDS = ["position", "name", "createdAt", "updatedAt"] as const;

export type LabelSortField = (typeof LABEL_SORT_FIELDS)[number];

const labelListQuerySchema = cursorQuerySchema.extend({
  search: searchSchema,
  ...localeQuerySchema.shape,
  ...sortQueryShape(LABEL_SORT_FIELDS, "position"),
  isEnabled: booleanFlagSchema.optional(),
});

export type LabelListQuery = z.infer<typeof labelListQuerySchema>;

export class LabelListQueryDto extends createZodDto(labelListQuerySchema) {}

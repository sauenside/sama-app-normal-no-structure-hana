import type { z } from "zod";
import { localeQuerySchema } from "@/shared/i18n";
import { cursorQuerySchema, sortQueryShape } from "@/shared/pagination";
import { booleanFlagSchema, createZodDto, searchSchema } from "@/shared/zod";

const MODIFIER_SORT_FIELDS = ["position", "name", "createdAt", "updatedAt"] as const;

export type ModifierSortField = (typeof MODIFIER_SORT_FIELDS)[number];

const modifierListQuerySchema = cursorQuerySchema.extend({
  search: searchSchema,
  ...localeQuerySchema.shape,
  ...sortQueryShape(MODIFIER_SORT_FIELDS, "position"),
  isActive: booleanFlagSchema.optional(),
  isEnabled: booleanFlagSchema.optional(),
  isRequired: booleanFlagSchema.optional(),
});

export type ModifierListQuery = z.infer<typeof modifierListQuerySchema>;

export class ModifierListQueryDto extends createZodDto(modifierListQuerySchema) {}

import { z } from "zod";
import { AttributeType } from "@/shared/database";
import { localeQuerySchema } from "@/shared/i18n";
import { cursorQuerySchema, sortQueryShape } from "@/shared/pagination";
import { booleanFlagSchema, createZodDto, searchSchema } from "@/shared/zod";

const ATTRIBUTE_SORT_FIELDS = ["position", "name", "createdAt", "updatedAt"] as const;

export type AttributeSortField = (typeof ATTRIBUTE_SORT_FIELDS)[number];

const attributeListQuerySchema = cursorQuerySchema.extend({
  search: searchSchema,
  ...localeQuerySchema.shape,
  ...sortQueryShape(ATTRIBUTE_SORT_FIELDS, "position"),
  type: z.enum(AttributeType).optional(),
  isEnabled: booleanFlagSchema.optional(),
  isFilterable: booleanFlagSchema.optional(),
});

export type AttributeListQuery = z.infer<typeof attributeListQuerySchema>;

export class AttributeListQueryDto extends createZodDto(attributeListQuerySchema) {}

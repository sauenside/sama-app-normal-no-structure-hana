import { z } from "zod";
import { idSetSchema } from "@/shared/dto";
import { createZodDto } from "@/shared/zod";

const GROUPS_MAX = 500;
const GROUP_SIZE_MAX = 1000;

// Каждая группа: соседи в новом порядке. Присылают только те группы, где что-то передвинули
const groupsSchema = z.array(idSetSchema(GROUP_SIZE_MAX, 1)).max(GROUPS_MAX);

const reorderMenuSchema = z.strictObject({
  // Корневые категории или подкатегории одной категории
  categories: groupsSchema,
  // Продукты одной категории
  products: groupsSchema,
});

export class ReorderMenuDto extends createZodDto(reorderMenuSchema) {}

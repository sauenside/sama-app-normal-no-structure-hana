import { createZodDto, requireAnyField } from "@/shared/zod";
import { createCategorySchema } from "./create-category.dto";

const updateCategorySchema = requireAnyField(createCategorySchema.partial());

export class UpdateCategoryDto extends createZodDto(updateCategorySchema) {}

import { idSchema } from "@/shared/dto";
import { createZodDto, requireAnyField } from "@/shared/zod";
import {
  bundleGroupListSchema,
  bundleGroupSchema,
  createProductSchema,
  productVariantSchema,
  variantListSchema,
} from "./create-product.dto";

// id есть — меняем эту строку, нет — добавляем новую; строка, которой нет в списке, удаляется
const savedRowShape = { id: idSchema.optional() };

const updateProductSchema = requireAnyField(
  createProductSchema
    .omit({ type: true })
    .extend({
      variants: variantListSchema(productVariantSchema.extend(savedRowShape)),
      bundleGroups: bundleGroupListSchema(bundleGroupSchema.extend(savedRowShape)),
    })
    .partial(),
);

export class UpdateProductDto extends createZodDto(updateProductSchema) {}

import { createZodDto, requireAnyField } from "@/shared/zod";
import { createPromotionSchema } from "./create-promotion.dto";

const updatePromotionSchema = requireAnyField(createPromotionSchema.partial());

export class UpdatePromotionDto extends createZodDto(updatePromotionSchema) {}

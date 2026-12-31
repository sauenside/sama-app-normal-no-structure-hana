import { createZodDto, requireAnyField } from "@/shared/zod";
import { createLabelSchema } from "./create-label.dto";

const updateLabelSchema = requireAnyField(createLabelSchema.partial());

export class UpdateLabelDto extends createZodDto(updateLabelSchema) {}

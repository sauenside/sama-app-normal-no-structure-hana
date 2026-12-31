import { createZodDto, requireAnyField } from "@/shared/zod";
import { createVacancySchema } from "./create-vacancy.dto";

const updateVacancySchema = requireAnyField(createVacancySchema.partial());

export class UpdateVacancyDto extends createZodDto(updateVacancySchema) {}

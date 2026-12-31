import { z } from "zod";
import { idSchema } from "./id-param.dto";

// Повторы убираются, порядок сохраняется
export const idSetSchema = (max: number, min = 0) =>
  z
    .array(idSchema)
    .min(min)
    .max(max)
    .transform((ids) => [...new Set(ids)]);

export const idListSchema = idSetSchema(100, 1);

import { createQueryKeys } from "@/shared/api/factories";
import type { LabelListQuery } from "./label.api";

export const labelKeys = createQueryKeys<LabelListQuery>("labels");

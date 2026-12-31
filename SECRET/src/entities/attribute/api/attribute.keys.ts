import { createQueryKeys } from "@/shared/api/factories";
import type { AttributeListQuery } from "./attribute.api";

export const attributeKeys = createQueryKeys<AttributeListQuery>("attributes");

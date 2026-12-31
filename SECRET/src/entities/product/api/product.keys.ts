import { createQueryKeys } from "@/shared/api/factories";
import type { ProductListQuery } from "./product.api";

export const productKeys = createQueryKeys<ProductListQuery>("products");

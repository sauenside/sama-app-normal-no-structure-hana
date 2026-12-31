import type { ProductSortKey } from "@/entities/product";
import { createSortStore } from "@/shared/lib/stores";

export const useProductSortStore = createSortStore<ProductSortKey>({ key: "position", order: "asc" });

import type { ProductListItem } from "@/entities/product";
import { pick } from "@/shared/lib/collections";
import { localizedKeys } from "@/shared/lib/localized";
import { createSelectionStore } from "@/shared/lib/stores";

const SELECTED_KEYS = ["id", ...localizedKeys("name")] as const satisfies readonly (keyof ProductListItem)[];

export type SelectedProduct = Pick<ProductListItem, (typeof SELECTED_KEYS)[number]>;

export const useProductSelection = createSelectionStore<SelectedProduct>();

export const toSelectedProduct = (product: SelectedProduct): SelectedProduct => pick(product, SELECTED_KEYS);

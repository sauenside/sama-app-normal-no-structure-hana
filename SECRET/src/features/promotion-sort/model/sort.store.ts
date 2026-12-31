import type { PromotionSortKey } from "@/entities/promotion";
import { createSortStore } from "@/shared/lib/stores";

export const usePromotionSortStore = createSortStore<PromotionSortKey>({ key: "position", order: "asc" });

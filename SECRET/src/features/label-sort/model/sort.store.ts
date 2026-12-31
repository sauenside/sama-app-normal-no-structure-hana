import type { LabelSortKey } from "@/entities/label";
import { createSortStore } from "@/shared/lib/stores";

export const useLabelSortStore = createSortStore<LabelSortKey>({ key: "position", order: "asc" });

import { modifierDictionary } from "@/entities/modifier";
import { createResourceSearch } from "@/shared/ui/resource-kit";
import { useModifierFiltersStore } from "../model/filters.store";

export const ModifierSearch = createResourceSearch({
  useStore: useModifierFiltersStore,
  id: "modifier-search",
  dictionary: modifierDictionary,
});

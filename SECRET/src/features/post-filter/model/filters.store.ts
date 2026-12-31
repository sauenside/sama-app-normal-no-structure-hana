import type { PostFilters } from "@/entities/post";
import { createFiltersStore } from "@/shared/lib/stores";

export const usePostFiltersStore = createFiltersStore<PostFilters>({
  search: "",
  status: "all",
  place: "all",
});

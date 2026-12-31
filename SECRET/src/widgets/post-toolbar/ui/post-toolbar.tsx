import { PostFilterMenu, PostSearch } from "@/features/post-filter";
import { PostSortMenu } from "@/features/post-sort";
import { ResourcePageToolbar } from "@/shared/ui/templates/resource-page";
import { FilterChips } from "./filter-chips";

export const PostToolbar = () => (
  <ResourcePageToolbar
    sort={<PostSortMenu />}
    search={<PostSearch />}
    filter={<PostFilterMenu />}
    chips={<FilterChips />}
  />
);

import { http } from "@/shared/api/client";
import { createResourceApi, type ResourceApi } from "@/shared/api/factories";
import type { SortValue } from "@/shared/lib/stores";
import type { DisplayStatusValue } from "@/shared/lib/visibility";
import type { PostPlace } from "../model/post.config";
import {
  postMetricsSchema,
  postPageSchema,
  postSchema,
  type Post,
  type PostInput,
  type PostMetrics,
  type PostPage,
} from "../model/schemas";

export type PostFilters = {
  search: string;
  status: "all" | DisplayStatusValue;
  place: "all" | PostPlace;
};

export type PostSortKey = "publishedAt" | "title" | "updatedAt" | "createdAt";

export type PostListQuery = {
  filters: PostFilters;
  sort: SortValue<PostSortKey>;
};

type PostListParams = PostListQuery & {
  cursor: string | null;
  limit: number;
};

// Общий CRUD из фабрики + статистика
export type PostApi = ResourceApi<Post, PostPage, PostInput, PostListParams> & {
  metrics: () => Promise<PostMetrics>;
};

const PATH = "/posts";

export const postApi: PostApi = {
  ...createResourceApi<Post, PostPage, PostInput, PostListParams>({
    path: PATH,
    itemSchema: postSchema,
    pageSchema: postPageSchema,
    toSearchParams: ({ filters, sort, cursor, limit }) => ({
      search: filters.search.trim() || undefined,
      isEnabled: filters.status === "all" ? undefined : filters.status === "visible",
      isListed: filters.place === "all" ? undefined : filters.place === "listed",
      sortBy: sort.key,
      sortOrder: sort.order,
      cursor: cursor ?? undefined,
      limit,
    }),
  }),
  metrics: async () => postMetricsSchema.parse((await http.get(`${PATH}/metrics`)).data),
};

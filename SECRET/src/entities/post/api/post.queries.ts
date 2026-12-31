import { useQuery } from "@tanstack/react-query";
import { createResourceHooks } from "@/shared/api/factories";
import { postApi, type PostListQuery } from "./post.api";
import { postKeys } from "./post.keys";

const PAGE_SIZE = 20;

export const postHooks = createResourceHooks({
  keys: postKeys,
  api: postApi,
  toParams: (query: PostListQuery, cursor) => ({ ...query, cursor, limit: PAGE_SIZE }),
});

export const usePostList = postHooks.useList;

export const usePost = postHooks.useDetail;

export const usePostMetrics = () =>
  useQuery({
    queryKey: postKeys.extra("metrics"),
    queryFn: postApi.metrics,
  });

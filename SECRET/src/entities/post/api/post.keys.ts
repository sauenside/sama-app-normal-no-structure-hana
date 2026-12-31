import { createQueryKeys } from "@/shared/api/factories";
import type { PostListQuery } from "./post.api";

export const postKeys = createQueryKeys<PostListQuery>("posts");

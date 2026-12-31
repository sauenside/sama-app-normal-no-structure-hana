import { AppError, toIdFields } from "@/shared/errors";

export const PostError = {
  notFound: (ids?: string[]) =>
    AppError.notFound("post not found", "POST_NOT_FOUND", ids && toIdFields(ids, "not found")),

  slugTaken: () => AppError.conflict("slug already taken", "POST_SLUG_TAKEN", { slug: "already taken" }),
};

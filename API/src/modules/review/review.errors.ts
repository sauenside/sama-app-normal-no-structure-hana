import { AppError, toIdFields } from "@/shared/errors";

export const ReviewError = {
  notFound: (ids?: string[]) =>
    AppError.notFound("review not found", "REVIEW_NOT_FOUND", ids && toIdFields(ids, "not found")),
  statusNotAllowed: (ids: string[]) =>
    AppError.conflict(
      "status does not fit the review type",
      "REVIEW_STATUS_NOT_ALLOWED",
      toIdFields(ids, "status not allowed"),
    ),
  replyNotAllowed: () => AppError.validation({ reply: "allowed only for a review" }),
};

import { AppError, toIdFields } from "@/shared/errors";

export const LabelError = {
  notFound: (ids?: string[]) =>
    AppError.notFound("label not found", "LABEL_NOT_FOUND", ids && toIdFields(ids, "not found")),
};

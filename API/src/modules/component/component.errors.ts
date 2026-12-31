import { AppError, toIdFields } from "@/shared/errors";

export const ComponentError = {
  notFound: (ids?: string[]) =>
    AppError.notFound("component not found", "COMPONENT_NOT_FOUND", ids && toIdFields(ids, "not found")),

  inUse: (ids: string[]) =>
    AppError.conflict("component is used in modifiers or products", "COMPONENT_IN_USE", toIdFields(ids, "in use")),
};

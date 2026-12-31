import { AppError, toIdFields } from "@/shared/errors";

export const ModifierError = {
  notFound: (ids?: string[]) =>
    AppError.notFound("modifier not found", "MODIFIER_NOT_FOUND", ids && toIdFields(ids, "not found")),

  inUse: (ids: string[]) =>
    AppError.conflict("modifier is used in products", "MODIFIER_IN_USE", toIdFields(ids, "used in products")),

  tooManyDefaults: () =>
    AppError.conflict("more default options than allowed to select", "MODIFIER_TOO_MANY_DEFAULTS", {
      options: "more default options than allowed to select",
    }),

  repeatedOptionName: () =>
    AppError.conflict("option names must be different", "MODIFIER_REPEATED_OPTION_NAME", {
      options: "option names must be different",
    }),

  componentNotFound: () =>
    AppError.conflict("component not found", "MODIFIER_COMPONENT_NOT_FOUND", { options: "component not found" }),
};

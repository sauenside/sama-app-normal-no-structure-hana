import { AppError, toIdFields } from "@/shared/errors";

export const AttributeError = {
  notFound: (ids?: string[]) =>
    AppError.notFound("attribute not found", "ATTRIBUTE_NOT_FOUND", ids && toIdFields(ids, "not found")),

  inUse: (ids: string[]) =>
    AppError.conflict("attribute is used in products", "ATTRIBUTE_IN_USE", toIdFields(ids, "used in products")),

  valueInUse: () =>
    AppError.conflict("attribute value is used in products", "ATTRIBUTE_VALUE_IN_USE", { values: "used in products" }),

  valuesRequired: () => AppError.validation({ values: "required" }),

  valuesNotAllowed: () => AppError.validation({ values: "not allowed for this type" }),

  colorRequired: (index: number) => AppError.validation({ [`values.${index}.color`]: "required" }),

  colorNotAllowed: (index: number) =>
    AppError.validation({ [`values.${index}.color`]: "not allowed for this type" }),

  unitNotAllowed: (field: string) => AppError.validation({ [field]: "not allowed for this type" }),
};

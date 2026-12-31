import { AppError, toIdFields } from "@/shared/errors";

export const BusinessError = {
  notFound: (ids?: string[]) =>
    AppError.notFound("business not found", "BUSINESS_NOT_FOUND", ids && toIdFields(ids, "not found")),

  defaultRequired: () =>
    AppError.conflict("one business must stay default", "BUSINESS_DEFAULT_REQUIRED", {
      isDefault: "choose another default business first",
    }),

  defaultHidden: () =>
    AppError.conflict("default business must stay visible", "BUSINESS_DEFAULT_HIDDEN", {
      isEnabled: "default business must stay visible",
    }),

  defaultDeleted: (id: string) =>
    AppError.conflict("default business can not be deleted", "BUSINESS_DEFAULT_DELETED", toIdFields([id], "default")),

  wifiNameRequired: () => AppError.validation({ wifiName: "required with: wifiPassword" }),
};

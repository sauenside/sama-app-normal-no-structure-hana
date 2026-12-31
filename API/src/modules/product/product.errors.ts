import { AppError, toIdFields } from "@/shared/errors";

export const ProductError = {
  notFound: (ids?: string[]) =>
    AppError.notFound("product not found", "PRODUCT_NOT_FOUND", ids && toIdFields(ids, "not found")),

  slugTaken: () => AppError.conflict("slug already taken", "PRODUCT_SLUG_TAKEN", { slug: "already taken" }),

  // Поле показывает, где артикул повторяется: sku продукта или variants.0.sku
  skuTaken: (field: string) =>
    AppError.conflict("sku already taken", "PRODUCT_SKU_TAKEN", { [field]: "already taken" }),

  // Категорию сменили, а у продукта остались атрибуты прежней
  categoryMismatch: () =>
    AppError.conflict("product has attributes not selected in category", "PRODUCT_CATEGORY_MISMATCH", {
      categoryId: "attributes not selected",
    }),

  // Набор остался бы без продукта
  inUse: (ids: string[]) => AppError.conflict("product is in a bundle", "PRODUCT_IN_USE", toIdFields(ids, "in use")),

  // Какую разновидность положить в набор, было бы непонятно
  variantsInBundle: () =>
    AppError.conflict("product in a bundle cannot have variants", "PRODUCT_VARIANTS_IN_BUNDLE", {
      variants: "product is in a bundle",
    }),

  referenceNotFound: (field: string) => AppError.validation({ [field]: "not found" }),
};

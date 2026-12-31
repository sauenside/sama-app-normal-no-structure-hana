// Модель
export {
  componentUnitSchema,
  productRefSchema,
  productTypeSchema,
  productUnitSchema,
  type Product,
  type ProductInput,
  type ProductListItem,
  type ProductRef,
  type ProductType,
} from "./model/schemas";
export { hoursLabel } from "./model/hours-label";
export { priceLabel } from "./model/price-label";
export { waitLabel } from "./model/wait-label";
export { WAIT_UNIT_MINUTES, WAIT_UNITS, type WaitUnit } from "./model/wait.config";

// Тексты на трёх языках
export { productDictionary } from "./dictionary/product.dictionary";

// API
export * from "./api";

// UI
export { ProductCell } from "./ui/product-cell";
export { ProductMenu } from "./ui/product-menu";
export { ProductPrice } from "./ui/product-price";
export { ProductThumb } from "./ui/product-thumb";
export { ProductsField } from "./ui/products-field";

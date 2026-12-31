// Модель
export { choiceLabels } from "./model/choice-label";
export { detailsLabel, unavailableLabel } from "./model/details-label";
export {
  canSelect,
  findMissing,
  findVariant,
  hasMissing,
  isChoiceFit,
  isFull,
  isInStock,
  toActualComponents,
  toAllergens,
  toBundled,
  toChoicePrice,
  toDefaultChoice,
  toDefaultComposition,
  toggleOption,
  type BundleChoice,
  type CompositionChoice,
  type ProductChoice,
} from "./model/product-choice";
export { toProductData } from "./model/product-data";
export { isValueInStock, pickVariant } from "./model/variant-choice";
export type { Composition, Product, ProductListItem } from "./model/product.schema";

// Интерфейс
export { ProductCards } from "./ui/product-cards";
export { ProductLabels } from "./ui/product-labels";
export { ProductPrice } from "./ui/product-price";
export { ProductStrip } from "./ui/product-strip";

// API
export { getProduct, getProducts, getPromotionProducts, getSuggestedProducts } from "./api/product.api";
export { useLoadProduct, useProductsByIds } from "./api/product.queries";

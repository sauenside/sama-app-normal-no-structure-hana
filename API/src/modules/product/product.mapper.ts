import type { ToPictureView } from "@/modules/picture";
import { toOffer } from "./product.offer";
import { toProductRef } from "./product.ref";
import { groupAttributes } from "./product.relations";
import type { ProductDetail, ProductRow } from "./product.repository";

type ComponentRef = ProductDetail["components"][number]["component"];

const toComponentRef = (component: ComponentRef, toPicture: ToPictureView) => ({
  ...component,
  picture: toPicture(component.picture),
});

// Строка списка: вместо галереи главное фото, вместо разновидностей их число и цена, как на сайте
export const toProductListItem = (
  { pictures, promotions, variants, _count, ...product }: ProductRow,
  toPicture: ToPictureView,
) => ({
  ...product,
  offer: toOffer({ price: product.price, variants, promotions }),
  picture: toPicture(pictures[0]?.picture ?? null),
  variantsCount: _count.variants,
});

// Один набор попадает сюда столько раз, в скольких его местах есть продукт
const toBundles = (options: ProductDetail["bundleOptions"]) => [
  ...new Map(options.map(({ group: { bundle } }) => [bundle.id, bundle])).values(),
];

// Один продукт для формы: строки связей раскрыты до самих записей
export const toSecretProduct = ({ bundleOptions, ...product }: ProductDetail, toPicture: ToPictureView) => ({
  ...product,
  pictures: product.pictures.map(({ picture }) => toPicture(picture)),
  attributes: groupAttributes(product.attributes),
  variants: product.variants.map(({ productPicture, values, ...variant }) => ({
    ...variant,
    pictureId: productPicture?.pictureId ?? null,
    values: values.map(({ value }) => value),
  })),
  components: product.components.map(({ component, ...productComponent }) => ({
    ...productComponent,
    component: toComponentRef(component, toPicture),
  })),
  modifiers: product.modifiers.map(({ modifier, replacedComponentId }) => ({
    replacedComponentId,
    modifier: {
      ...modifier,
      options: modifier.options.map(({ component, ...option }) => ({
        ...option,
        component: component && toComponentRef(component, toPicture),
      })),
    },
  })),
  labels: product.labels.map(({ label }) => label),
  promotions: product.promotions.map(({ promotion }) => promotion),
  recommendations: product.recommendations.map(({ recommended }) => toProductRef(recommended, toPicture)),
  bundleGroups: product.bundleGroups.map((group) => ({
    ...group,
    options: group.options.map((option) => ({ ...option, product: toProductRef(option.product, toPicture) })),
  })),
  bundles: toBundles(bundleOptions),
});

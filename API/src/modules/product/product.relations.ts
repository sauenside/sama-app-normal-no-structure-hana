import { nanoid } from "nanoid";
import type {
  ProductAttribute,
  ProductBundleGroup,
  ProductBundleOption,
  ProductComponent,
  ProductLabel,
  ProductModifier,
  ProductPicture,
  ProductRecommendation,
  ProductVariant,
  ProductVariantValue,
} from "@/shared/database";
import type { UpdateProductDto } from "./dto/update-product.dto";
import type { ProductDetail } from "./product.repository";

// Всё, что у продукта хранится в отдельных таблицах, в том виде, в каком приходит в запросе
export type ProductRelations = Required<
  Pick<
    UpdateProductDto,
    | "pictureIds"
    | "attributes"
    | "variants"
    | "components"
    | "modifiers"
    | "labelIds"
    | "recommendationIds"
    | "bundleGroups"
  >
>;

export const NO_RELATIONS: ProductRelations = {
  pictureIds: [],
  attributes: [],
  variants: [],
  components: [],
  modifiers: [],
  labelIds: [],
  recommendationIds: [],
  bundleGroups: [],
};

const pickDefined = <T extends object>(record: T) =>
  Object.fromEntries(Object.entries(record).filter(([, value]) => value !== undefined)) as Partial<T>;

// Делит запрос на поля самого продукта и те связи, которые прислали
export const splitRelations = <T extends Partial<ProductRelations>>({
  pictureIds,
  attributes,
  variants,
  components,
  modifiers,
  labelIds,
  recommendationIds,
  bundleGroups,
  ...fields
}: T) => ({
  fields,
  relations: pickDefined({
    pictureIds,
    attributes,
    variants,
    components,
    modifiers,
    labelIds,
    recommendationIds,
    bundleGroups,
  }) as Partial<ProductRelations>,
});

// Строки по таблицам базы; таблицы, которой здесь нет, запись не касается
export type RelationRows = {
  ProductPicture?: ProductPicture[];
  ProductAttribute?: ProductAttribute[];
  ProductVariant?: ProductVariant[];
  ProductVariantValue?: ProductVariantValue[];
  ProductComponent?: ProductComponent[];
  ProductModifier?: ProductModifier[];
  ProductLabel?: ProductLabel[];
  ProductRecommendation?: ProductRecommendation[];
  ProductBundleGroup?: ProductBundleGroup[];
  ProductBundleOption?: ProductBundleOption[];
};

// Несколько значений одного атрибута лежат в базе несколькими строками
export const groupAttributes = (rows: ProductDetail["attributes"]) =>
  [...new Set(rows.map((row) => row.attribute.id))].map((attributeId) => {
    const ownRows = rows.filter((row) => row.attribute.id === attributeId);
    const [{ attribute, number, boolean }] = ownRows;
    return { attribute, values: ownRows.flatMap(({ value }) => value ?? []), number, boolean };
  });

// Все атрибуты продукта: и характеристики, и те, по которым выбирает покупатель
export const toAttributeIds = ({ attributes, variants }: ProductDetail) => [
  ...attributes.map(({ attribute }) => attribute.id),
  ...variants.flatMap(({ values }) => values.map(({ value }) => value.attributeId)),
];

// Сохранённое в том же виде, что и запрос: проверки видят продукт целиком, даже когда меняют только часть
export const toRelations = (product: ProductDetail): ProductRelations => ({
  pictureIds: product.pictures.map(({ picture }) => picture.id),
  attributes: groupAttributes(product.attributes).map(({ attribute, values, number, boolean }) => ({
    attributeId: attribute.id,
    valueIds: values.map((value) => value.id),
    number,
    boolean,
  })),
  variants: product.variants.map(({ values, productPicture, ...variant }) => ({
    ...variant,
    valueIds: values.map(({ value }) => value.id),
    pictureId: productPicture?.pictureId ?? null,
  })),
  components: product.components.map(({ component, ...productComponent }) => ({
    ...productComponent,
    componentId: component.id,
  })),
  modifiers: product.modifiers.map(({ modifier, replacedComponentId }) => ({
    modifierId: modifier.id,
    replacedComponentId,
  })),
  labelIds: product.labels.map(({ label }) => label.id),
  recommendationIds: product.recommendations.map(({ recommended }) => recommended.id),
  bundleGroups: product.bundleGroups.map(({ options, ...group }) => ({
    ...group,
    options: options.map((option) => ({ productId: option.product.id, price: option.price })),
  })),
});

// Форма присылает галерею при каждом сохранении; та же галерея записи не требует
const isSameGallery = (changed: string[], saved: string[]) => changed.join() === saved.join();

// Фото и разновидности записываются вместе: разновидность ссылается на строку фото.
// Если фото убрали из галереи, сохранённая разновидность остаётся без него
export const completeGallery = (
  changed: Partial<ProductRelations>,
  saved: ProductRelations,
): Partial<ProductRelations> => {
  if (!changed.variants && (!changed.pictureIds || isSameGallery(changed.pictureIds, saved.pictureIds))) {
    const { pictureIds: _samePictureIds, ...others } = changed;
    return others;
  }

  const pictureIds = changed.pictureIds ?? saved.pictureIds;
  const savedVariants = saved.variants.map((variant) => ({
    ...variant,
    pictureId: pictureIds.find((pictureId) => pictureId === variant.pictureId) ?? null,
  }));
  return { ...changed, pictureIds, variants: changed.variants ?? savedVariants };
};

const withPosition = <T extends object>(items?: T[]) => items?.map((item, index) => ({ ...item, position: index + 1 }));

export const toRelationRows = (productId: string, relations: Partial<ProductRelations>): RelationRows => {
  const { attributes, labelIds, recommendationIds } = relations;
  const pictures = withPosition(relations.pictureIds?.map((pictureId) => ({ id: nanoid(), productId, pictureId })));
  const variants = withPosition(relations.variants?.map((variant) => ({ ...variant, id: variant.id ?? nanoid() })));
  const bundleGroups = withPosition(relations.bundleGroups?.map((group) => ({ ...group, id: group.id ?? nanoid() })));

  return {
    ProductPicture: pictures,
    ProductAttribute: attributes?.flatMap(({ valueIds, ...attribute }) =>
      (valueIds.length > 0 ? valueIds : [null]).map((valueId) => ({ ...attribute, id: nanoid(), productId, valueId })),
    ),
    ProductVariant: variants?.map(({ valueIds, pictureId, sku = null, ...variant }) => ({
      ...variant,
      productId,
      sku,
      productPictureId: pictures?.find((picture) => picture.pictureId === pictureId)?.id ?? null,
    })),
    ProductVariantValue: variants?.flatMap(({ id, valueIds }) =>
      valueIds.map((valueId) => ({ variantId: id, valueId })),
    ),
    ProductComponent: withPosition(relations.components?.map((component) => ({ ...component, productId }))),
    ProductModifier: withPosition(relations.modifiers?.map((modifier) => ({ ...modifier, productId }))),
    ProductLabel: labelIds?.map((labelId) => ({ productId, labelId })),
    ProductRecommendation: withPosition(recommendationIds?.map((recommendedId) => ({ productId, recommendedId }))),
    ProductBundleGroup: bundleGroups?.map(
      ({ options: _options, nameKk = null, nameRu = null, nameEn = null, ...group }) => ({
        ...group,
        bundleId: productId,
        nameKk,
        nameRu,
        nameEn,
      }),
    ),
    ProductBundleOption: bundleGroups?.flatMap(({ id, options }) =>
      options.map((option, index) => ({ ...option, groupId: id, position: index + 1 })),
    ),
  };
};

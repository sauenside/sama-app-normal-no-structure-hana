import { MediaType, ProductType, type Attribute, type AttributeValue, type Product } from "@/shared/database";
import { AppError } from "@/shared/errors";
import { isLocalizedEmpty } from "@/shared/i18n";
import { ProductError } from "./product.errors";
import type { ProductRelations } from "./product.relations";

type SkuOwner = { sku?: string | null; variants: { sku?: string | null }[] };

// Атрибут, который можно указать у продукта, и те его значения, что есть в запросе
export type AllowedAttribute = Pick<Attribute, "id" | "type"> & { values: Pick<AttributeValue, "id">[] };

// Чего не бывает у продукта каждого вида
const FOREIGN_RELATIONS = {
  SIMPLE: ["bundleGroups"],
  BUNDLE: ["attributes", "variants", "components", "modifiers"],
} as const satisfies Record<ProductType, readonly (keyof ProductRelations)[]>;

const VALUE_FIELDS = ["valueIds", "number", "boolean"] as const;

// Какое поле заполняется у атрибута каждого типа
const FIELD_BY_TYPE: Record<Attribute["type"], (typeof VALUE_FIELDS)[number]> = {
  LIST: "valueIds",
  COLOR: "valueIds",
  NUMBER: "number",
  BOOLEAN: "boolean",
};

const isFilled = (value: string[] | number | boolean | null) =>
  Array.isArray(value) ? value.length > 0 : value !== null;

const toKey = (ids: string[]) => [...ids].sort().join();

export const assertTypeFits = ({ type = ProductType.SIMPLE, ...relations }: ProductRelations & { type?: ProductType }) => {
  const foreign = FOREIGN_RELATIONS[type].find((field) => relations[field].length > 0);
  if (foreign) throw AppError.validation({ [foreign]: `not allowed for product type: "${type}"` });
  if (type === ProductType.BUNDLE && relations.bundleGroups.length === 0) {
    throw AppError.validation({ bundleGroups: "required" });
  }
};

// Эмодзи хранится, только пока выбран
export const resolveEmoji = ({ mediaType, emoji }: Partial<Pick<Product, "mediaType" | "emoji">>) => {
  if (mediaType !== MediaType.EMOJI) return null;
  if (!emoji) throw AppError.validation({ emoji: `required for media type: "${mediaType}"` });
  return emoji;
};

// Метку убрали с продукта — с карточки она тоже исчезает
export const resolveCardLabelId = ({
  cardLabelId,
  labelIds,
}: Partial<Pick<Product, "cardLabelId">> & Pick<ProductRelations, "labelIds">) =>
  labelIds.find((labelId) => labelId === cardLabelId) ?? null;

// Покупатель выбирает из нескольких продуктов, и ему нужно название: «пончик на выбор»
export const assertBundleGroupsNamed = (groups: ProductRelations["bundleGroups"]) => {
  const wrongIndex = groups.findIndex((group) => group.options.length > 1 && isLocalizedEmpty(group, "name"));
  if (wrongIndex !== -1) {
    throw AppError.validation({ [`bundleGroups.${wrongIndex}.name`]: "required" });
  }
};

export const assertCategoryFits = (savedAttributeIds: string[], allowed: AllowedAttribute[]) => {
  const allowedIds = new Set(allowed.map(({ id }) => id));
  if (savedAttributeIds.some((id) => !allowedIds.has(id))) throw ProductError.categoryMismatch();
};

export const assertAttributesFit = (attributes: ProductRelations["attributes"], allowed: AllowedAttribute[]) => {
  attributes.forEach((item, index) => {
    const path = `attributes.${index}`;
    const attribute = allowed.find(({ id }) => id === item.attributeId);
    if (!attribute) throw AppError.validation({ [`${path}.attributeId`]: "not selected in category" });

    const expectedField = FIELD_BY_TYPE[attribute.type];
    const wrongField = VALUE_FIELDS.find((field) => isFilled(item[field]) !== (field === expectedField));
    if (wrongField) {
      const message = wrongField === expectedField ? "required" : "not allowed for this type";
      throw AppError.validation({ [`${path}.${wrongField}`]: message });
    }

    if (item.valueIds.some((valueId) => !attribute.values.some(({ id }) => id === valueId))) {
      throw AppError.validation({ [`${path}.valueIds`]: "not found in this attribute" });
    }
  });
};

// У каждой разновидности по одному значению одних и тех же атрибутов, иначе покупатель не сможет её выбрать
export const assertVariantsFit = (
  { variants, attributes }: Pick<ProductRelations, "variants" | "attributes">,
  allowed: AllowedAttribute[],
) => {
  const attributeIdByValueId = new Map(allowed.flatMap(({ id, values }) => values.map((value) => [value.id, id])));
  const describingIds = new Set(attributes.map(({ attributeId }) => attributeId));
  const combinations = new Set<string>();
  let expectedAttributes: string | undefined;

  variants.forEach(({ valueIds }, index) => {
    const fail = (message: string) => AppError.validation({ [`variants.${index}.valueIds`]: message });

    const attributeIds = valueIds.flatMap((valueId) => attributeIdByValueId.get(valueId) ?? []);
    if (attributeIds.length < valueIds.length) throw fail("not selected in category");
    if (new Set(attributeIds).size < attributeIds.length) throw fail("expected one value per attribute");
    if (attributeIds.some((id) => describingIds.has(id))) throw fail("attribute already describes the product");

    expectedAttributes ??= toKey(attributeIds);
    if (toKey(attributeIds) !== expectedAttributes) throw fail("expected same attributes in every variant");

    const combination = toKey(valueIds);
    if (combinations.has(combination)) throw fail("repeated");
    combinations.add(combination);
  });
};

export const assertVariantPicturesFit = ({
  variants,
  pictureIds,
}: Pick<ProductRelations, "variants" | "pictureIds">) => {
  const wrongIndex = variants.findIndex(({ pictureId }) => pictureId && !pictureIds.includes(pictureId));
  if (wrongIndex !== -1) throw AppError.validation({ [`variants.${wrongIndex}.pictureId`]: "not found in pictures" });
};

// Заменить можно только то, что есть в составе
export const assertReplacementsFit = ({
  modifiers,
  components,
}: Pick<ProductRelations, "modifiers" | "components">) => {
  const componentIds = new Set(components.map(({ componentId }) => componentId));
  const wrongIndex = modifiers.findIndex(
    ({ replacedComponentId }) => replacedComponentId && !componentIds.has(replacedComponentId),
  );
  if (wrongIndex !== -1) {
    throw AppError.validation({ [`modifiers.${wrongIndex}.replacedComponentId`]: "not found in components" });
  }
};

// Заполненные артикулы и поля, в которых они пришли
const toSkuEntries = ({ sku, variants }: SkuOwner) => [
  ...(sku ? [{ field: "sku", sku }] : []),
  ...variants.flatMap((variant, index) => (variant.sku ? { field: `variants.${index}.sku`, sku: variant.sku } : [])),
];

export const toSkus = (owner: SkuOwner) => toSkuEntries(owner).map(({ sku }) => sku);

// Артикул не повторяется ни у других продуктов, ни внутри этого: у продукта и его разновидностей он общий по смыслу
export const assertSkusFree = (owner: SkuOwner, takenSkus: string[]) => {
  const seenSkus = new Set(takenSkus);
  toSkuEntries(owner).forEach(({ field, sku }) => {
    if (seenSkus.has(sku)) throw ProductError.skuTaken(field);
    seenSkus.add(sku);
  });
};

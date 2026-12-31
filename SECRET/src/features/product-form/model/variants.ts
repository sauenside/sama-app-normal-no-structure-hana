import type { AttributeOption } from "@/entities/attribute";
import type { Locale } from "@/shared/config/locale";
import { displayName } from "@/shared/lib/localized";
import type { AttributesFormValues, VariantFormValues } from "./product-form.schema";

// Атрибут, который выбирает покупатель, и те его значения, что есть у продукта
type SelectableAttribute = {
  attribute: AttributeOption;
  values: AttributeOption["values"];
};

export const getSelectableAttributes = (
  available: AttributeOption[],
  attributes: AttributesFormValues,
): SelectableAttribute[] =>
  available
    .filter(({ id }) => attributes[id]?.isSelectable)
    .map((attribute) => ({
      attribute,
      values: attribute.values.filter(({ id }) => attributes[attribute.id].valueIds.includes(id)),
    }));

// Сколько получится разновидностей: 2 цвета и 3 размера — 6
export const countVariants = (selectable: SelectableAttribute[]) =>
  selectable.length === 0 ? 0 : selectable.reduce((count, { values }) => count * values.length, 1);

// Одна и та же разновидность, в каком бы порядке ни шли её значения
export const toVariantKey = (valueIds: readonly string[]) => [...valueIds].sort().join();

// По цвету: у каждого цвета своё фото; если цвета нет — по первому атрибуту
const getGroupAttribute = (selectable: SelectableAttribute[]) =>
  selectable.find(({ attribute }) => attribute.type === "COLOR") ?? selectable[0];

const combine = (selectable: SelectableAttribute[]) =>
  selectable.reduce<string[][]>(
    (rows, { values }) => rows.flatMap((row) => values.map(({ id }) => [...row, id])),
    [[]],
  );

const isPartOf = (part: string[], whole: string[]) => part.every((id) => whole.includes(id));

// Все сочетания выбранных значений. known — разновидности, которые уже были в форме или у продукта:
// они возвращаются со своими id, ценой и артикулом
export const buildVariants = (
  selectable: SelectableAttribute[],
  current: VariantFormValues[],
  known: ReadonlyMap<string, VariantFormValues>,
): VariantFormValues[] => {
  if (selectable.length === 0) return [];
  const groupValueIds = getGroupAttribute(selectable).values.map(({ id }) => id);

  return combine(selectable).map((valueIds) => {
    const existing = known.get(toVariantKey(valueIds));
    if (existing) return { ...existing, valueIds };

    // Добавили или убрали целый атрибут: настройки — от разновидности, из которой получилась эта
    const source = current.find(
      (variant) => isPartOf(variant.valueIds, valueIds) || isPartOf(valueIds, variant.valueIds),
    );
    // Добавили значение, например ещё один размер: фото — как у того же цвета
    const groupValueId = valueIds.find((id) => groupValueIds.includes(id));
    const neighbour = current.find((variant) => variant.valueIds.some((id) => id === groupValueId));

    return {
      id: null,
      valueIds,
      // Артикул у каждой свой, копировать его нельзя
      sku: "",
      price: source?.price ?? "",
      pictureId: (source ?? neighbour)?.pictureId ?? null,
      isActive: source?.isActive ?? true,
      isEnabled: source?.isEnabled ?? true,
    };
  });
};

// Разновидности по группам. name — остальные значения: в группе «чёрный» это «S», «M», а если атрибут один, пусто
export const groupVariants = (
  selectable: SelectableAttribute[],
  variants: VariantFormValues[],
  locale: Locale,
) => {
  const group = getGroupAttribute(selectable);
  const others = selectable.filter((item) => item !== group);

  return group.values.map((value) => ({
    value,
    rows: variants.flatMap((variant, index) =>
      variant.valueIds.includes(value.id)
        ? [
            {
              // Место в списке формы: по нему поля строки
              index,
              variant,
              name: others
                .flatMap(({ values }) => values.filter(({ id }) => variant.valueIds.includes(id)))
                .map((item) => displayName(item, locale))
                .join(", "),
            },
          ]
        : [],
    ),
  }));
};

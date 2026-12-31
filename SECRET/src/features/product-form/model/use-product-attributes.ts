import { useEffect, useMemo } from "react";
import type { AttributeOption } from "@/entities/attribute";
import { productDictionary } from "@/entities/product";
import { useDictionary, useLocale } from "@/shared/i18n";
import { clearFieldErrors } from "@/shared/lib/form";
import { fillText, quote } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { toast } from "@/shared/ui/overlays/toast";
import {
  EMPTY_ATTRIBUTE,
  SELECTABLE_ATTRIBUTES_MAX,
  VARIANTS_MAX,
  type AttributeFormValues,
  type AttributesFormValues,
  type GetAvailable,
  type VariantFormValues,
} from "./product-form.schema";
import type { ProductForm } from "./use-product-form";
import { buildVariants, countVariants, getSelectableAttributes, toVariantKey } from "./variants";

const TOAST_ID = "product-attributes";

type ProductAttributesConfig = {
  form: ProductForm;
  getAvailable: GetAvailable;
  // Разновидности, с которыми форма открылась или сохранилась
  savedVariants: VariantFormValues[];
};

// Изменение атрибутов и категории: разновидности пересобираются вместе с ними
export const useProductAttributes = ({ form, getAvailable, savedVariants }: ProductAttributesConfig) => {
  const locale = useLocale();
  const dictionary = useDictionary(productDictionary);

  // Всё, что уже было в форме: вернули значение или категорию — вернулись цена, артикул и id разновидности
  const known = useMemo(
    () => new Map(savedVariants.map((variant) => [toVariantKey(variant.valueIds), variant])),
    [savedVariants],
  );

  useEffect(() => () => toast.dismiss(TOAST_ID), []);

  const rebuildVariants = () => {
    const { attributes, categoryId, variants } = form.state.values;
    for (const variant of variants) known.set(toVariantKey(variant.valueIds), variant);
    // Строки сдвинутся, и прежние ошибки оказались бы у чужих
    clearFieldErrors(form, "variants");
    form.setFieldValue(
      "variants",
      buildVariants(getSelectableAttributes(getAvailable(categoryId), attributes), variants, known),
    );
  };

  const changeCategory = (categoryId: string) => {
    form.setFieldValue("categoryId", categoryId);
    rebuildVariants();
  };

  const applyAttributes = (attributes: AttributesFormValues) => {
    form.setFieldValue("attributes", attributes);
    rebuildVariants();
  };

  // Атрибуты с изменением. Без значений покупателю выбирать не из чего, отметка снимается сама
  const withChange = (attributeId: string, patch: Partial<AttributeFormValues>): AttributesFormValues => {
    const { attributes } = form.state.values;
    const changed = { ...(attributes[attributeId] ?? EMPTY_ATTRIBUTE), ...patch };
    const isSelectable = changed.isSelectable && changed.valueIds.length > 0;
    return { ...attributes, [attributeId]: { ...changed, isSelectable } };
  };

  const changeAttribute = (attribute: AttributeOption, patch: Partial<AttributeFormValues>) => {
    const { attributes, categoryId, variants } = form.state.values;
    const next = withChange(attribute.id, patch);
    const wasSelectable = attributes[attribute.id]?.isSelectable ?? false;
    const { isSelectable } = next[attribute.id];

    if (!wasSelectable && !isSelectable) {
      form.setFieldValue("attributes", next);
      return;
    }

    const selectable = getSelectableAttributes(getAvailable(categoryId), next);
    const count = countVariants(selectable);

    if (selectable.length > SELECTABLE_ATTRIBUTES_MAX) {
      toast.warning(fillText(dictionary.attributes.tooManySelectable, { count: SELECTABLE_ATTRIBUTES_MAX }), { id: TOAST_ID });
      return;
    }
    if (count > VARIANTS_MAX) {
      toast.warning(dictionary.attributes.tooManyVariants, {
        id: TOAST_ID,
        text: fillText(dictionary.attributes.tooManyVariantsText, { count, maximum: VARIANTS_MAX }),
      });
      return;
    }
    if (isSelectable) {
      applyAttributes(next);
      return;
    }

    toast.warning(fillText(dictionary.attributes.unselectQuestion, { name: quote(displayName(attribute, locale)) }), {
      id: TOAST_ID,
      text:
        count === 0
          ? fillText(dictionary.attributes.allVariantsRemoved, { count: variants.length })
          : fillText(dictionary.attributes.variantsLeft, { count, total: variants.length }),
      duration: 10000,
      urgent: true,
      actions: [
        // Пока вопрос висел, форму могли изменить: считаем заново
        { label: dictionary.attributes.unselect, onClick: () => applyAttributes(withChange(attribute.id, patch)) },
        { label: dictionary.attributes.keep, onClick: () => undefined },
      ],
    });
  };

  return { changeAttribute, changeCategory };
};

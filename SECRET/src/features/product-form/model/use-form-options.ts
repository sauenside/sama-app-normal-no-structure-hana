import { useAttributeOptions, type AttributeOption } from "@/entities/attribute";
import { useCategoryOptions, type CategoryOption } from "@/entities/category";
import { useComponentOptions, type ComponentOption } from "@/entities/component";
import { useLabelOptions } from "@/entities/label";
import { useModifierChoices, type ModifierChoice } from "@/entities/modifier";

// Записи, из которых собирают продукт
export type FormOptions = {
  categories: CategoryOption[];
  attributes: AttributeOption[];
  components: ComponentOption[];
  modifiers: ModifierChoice[];
};

// options нет, пока загружено не всё: без списка атрибутов сохранение формы стёрло бы их у продукта
export const useFormOptions = (): { options?: FormOptions; isError: boolean } => {
  const { data: categories, isError: isCategoriesError } = useCategoryOptions();
  const { data: attributes, isError: isAttributesError } = useAttributeOptions();
  const { data: components, isError: isComponentsError } = useComponentOptions();
  const { data: modifiers, isError: isModifiersError } = useModifierChoices();
  // Сами метки берёт LabelPicker, здесь только ждём их: иначе поле сначала показало бы «без меток»
  const { data: labels, isError: isLabelsError } = useLabelOptions();

  if (categories && attributes && components && modifiers && labels) {
    return { options: { categories, attributes, components, modifiers }, isError: false };
  }

  return {
    isError: isCategoriesError || isAttributesError || isComponentsError || isModifiersError || isLabelsError,
  };
};

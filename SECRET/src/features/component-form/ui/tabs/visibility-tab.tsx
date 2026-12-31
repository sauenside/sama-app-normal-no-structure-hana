import { useStore } from "@tanstack/react-form";
import { componentDictionary } from "@/entities/component";
import { useDictionary } from "@/shared/i18n";
import { DisplaySettings } from "@/shared/ui/form/visibility-settings";
import { useChangeToast } from "@/shared/ui/overlays/toast";
import type { ComponentForm } from "../../model/use-component-form";

// Показывать ли компонент покупателям; скрытый аллерген опасен, поэтому о нём предупреждаем
export const VisibilityTab = ({ form }: { form: ComponentForm }) => {
  const dictionary = useDictionary(componentDictionary);
  const isHiddenAllergen = useStore(form.store, ({ values }) => values.isAllergen && !values.isEnabled);

  useChangeToast("component-hidden-allergen", isHiddenAllergen ? dictionary.allergenHidden : undefined);

  return (
    <DisplaySettings
      form={form}
      idPrefix="component"
      hint={isHiddenAllergen ? dictionary.allergenHidden : dictionary.showHint}
    />
  );
};

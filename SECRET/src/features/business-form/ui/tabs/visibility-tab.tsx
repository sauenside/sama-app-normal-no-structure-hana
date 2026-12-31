import { businessDictionary } from "@/entities/business";
import { useDictionary } from "@/shared/i18n";
import { Switch } from "@/shared/ui/controls/switch";
import { SettingRow } from "@/shared/ui/form/setting-row";
import { DisplaySettings } from "@/shared/ui/form/visibility-settings";
import type { BusinessForm } from "../../model/use-business-form";

type VisibilityTabProps = {
  form: BusinessForm;
  // Уже по умолчанию: снять отметку можно, только поставив её другому филиалу
  isDefaultLocked: boolean;
};

// Виден ли филиал на сайте и тот ли он, чей каталог в этой админке
export const VisibilityTab = ({ form, isDefaultLocked }: VisibilityTabProps) => {
  const dictionary = useDictionary(businessDictionary);

  return (
    <DisplaySettings form={form} idPrefix="business" hint={dictionary.showHint}>
      <form.Field name="isDefault">
        {(field) => (
          <SettingRow
            controlId="business-default"
            label={dictionary.isDefault}
            hint={
              isDefaultLocked
                ? dictionary.isDefaultLockedHint
                : dictionary.isDefaultHint
            }
            disabled={isDefaultLocked}
            control={
              <Switch
                id="business-default"
                checked={field.state.value}
                disabled={isDefaultLocked}
                onChange={(value) => field.handleChange(value)}
              />
            }
          />
        )}
      </form.Field>
    </DisplaySettings>
  );
};

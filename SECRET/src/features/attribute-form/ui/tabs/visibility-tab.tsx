import { useStore } from "@tanstack/react-form";
import { attributeDictionary } from "@/entities/attribute";
import { useDictionary } from "@/shared/i18n";
import { Switch } from "@/shared/ui/controls/switch";
import { SettingRow } from "@/shared/ui/form/setting-row";
import { DisplaySettings } from "@/shared/ui/form/visibility-settings";
import type { AttributeForm } from "../../model/use-attribute-form";

// Показывать ли атрибут покупателям и можно ли по нему искать продукты
export const VisibilityTab = ({ form }: { form: AttributeForm }) => {
  const dictionary = useDictionary(attributeDictionary);
  const isEnabled = useStore(form.store, (state) => state.values.isEnabled);
  const isNumber = useStore(form.store, (state) => state.values.type === "NUMBER");
  const isFilterable = useStore(form.store, (state) => state.values.isFilterable);

  return (
    <DisplaySettings
      form={form}
      idPrefix="attribute"
      hint={dictionary.showHint}
    >
      <SettingRow
        controlId="attribute-filterable"
        label={dictionary.showInFilter}
        hint={isNumber ? dictionary.numberNotInFilter : dictionary.showInFilterHint}
        disabled={!isEnabled || isNumber}
        control={
          <Switch
            id="attribute-filterable"
            checked={isFilterable && !isNumber}
            disabled={!isEnabled || isNumber}
            onChange={(value) => form.setFieldValue("isFilterable", value)}
          />
        }
      />
    </DisplaySettings>
  );
};

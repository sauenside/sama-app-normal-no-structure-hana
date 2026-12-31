import { Checkbox } from "@/shared/ui/controls/checkbox";
import { SettingRow } from "@/shared/ui/form/setting-row";
import type { SettingsFormValues } from "../../model/settings-form.schema";
import type { SettingsForm } from "../../model/use-settings-form";

// Настройки «да или нет»
type CheckName = {
  [Name in keyof SettingsFormValues]: SettingsFormValues[Name] extends boolean ? Name : never;
}[keyof SettingsFormValues];

type SettingCheckProps = {
  form: SettingsForm;
  name: CheckName;
  label: string;
  hint?: string;
};

// Строка с галочкой
export const SettingCheck = ({ form, name, label, hint }: SettingCheckProps) => (
  <form.Field name={name}>
    {(field) => (
      <SettingRow
        controlId={`settings-${name}`}
        label={label}
        hint={hint}
        control={
          <Checkbox
            id={`settings-${name}`}
            checked={field.state.value}
            onChange={() => field.handleChange(!field.state.value)}
          />
        }
      />
    )}
  </form.Field>
);

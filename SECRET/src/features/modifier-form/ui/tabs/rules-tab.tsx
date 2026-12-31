import { modifierDictionary } from "@/entities/modifier";
import { useDictionary } from "@/shared/i18n";
import { Input } from "@/shared/ui/controls/input";
import { Segmented } from "@/shared/ui/controls/segmented";
import { Switch } from "@/shared/ui/controls/switch";
import { Field } from "@/shared/ui/form/field";
import { SettingList, SettingRow } from "@/shared/ui/form/setting-row";
import type { LimitKind } from "../../model/modifier-form.schema";
import type { ModifierForm } from "../../model/use-modifier-form";

const LIMIT_KINDS: readonly LimitKind[] = ["one", "several", "unlimited"];

// Обязательно ли выбирать и сколько вариантов можно взять
export const RulesTab = ({ form }: { form: ModifierForm }) => {
  const dictionary = useDictionary(modifierDictionary);
  const limitOptions = LIMIT_KINDS.map((value) => ({ value, label: dictionary.limits[value] }));

  return (
    <>
      <SettingList>
        <form.Field name="isRequired">
          {(field) => (
            <SettingRow
              controlId="modifier-required"
              label={dictionary.requireSelection}
              hint={dictionary.requireSelectionHint}
              control={
                <Switch
                  id="modifier-required"
                  checked={field.state.value}
                  onChange={(value) => field.handleChange(value)}
                />
              }
            />
          )}
        </form.Field>
      </SettingList>

      <form.Field name="limitKind">
        {(kind) => (
          <>
            <Field label={dictionary.limitLabel}>
              <Segmented
                options={limitOptions}
                value={kind.state.value}
                onChange={(value) => kind.handleChange(value)}
              />
            </Field>

            {kind.state.value === "several" && (
              <form.Field name="limitCount">
                {(field) => (
                  <Field label={dictionary.maximum} htmlFor="modifier-limit" inline>
                    <Input
                      id="modifier-limit"
                      type="number"
                      min={2}
                      compact
                      value={field.state.value}
                      invalid={field.state.meta.errors.length > 0}
                      onChange={(event) => field.handleChange(event.target.valueAsNumber)}
                    />
                  </Field>
                )}
              </form.Field>
            )}
          </>
        )}
      </form.Field>
    </>
  );
};

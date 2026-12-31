import { businessDictionary } from "@/entities/business";
import { useDictionary } from "@/shared/i18n";
import { Input } from "@/shared/ui/controls/input";
import { Switch } from "@/shared/ui/controls/switch";
import { Field } from "@/shared/ui/form/field";
import { FieldRow } from "@/shared/ui/form/field-row";
import { SettingRow } from "@/shared/ui/form/setting-row";
import type { BusinessForm } from "../../model/use-business-form";
import { TextField } from "./text-field";

// Что гость спрашивает у официанта: процент за обслуживание и Wi-Fi
export const ServiceTab = ({ form }: { form: BusinessForm }) => {
  const dictionary = useDictionary(businessDictionary);

  return (
    <>
      <form.Field name="serviceCharge">
        {(field) => (
          <Field
            label={dictionary.serviceChargeLabel}
            htmlFor="business-service-charge"
            hint={dictionary.serviceChargeHint}
          >
            <Input
              id="business-service-charge"
              inputMode="numeric"
              value={field.state.value}
              placeholder={dictionary.serviceChargePlaceholder}
              invalid={field.state.meta.errors.length > 0}
              onChange={(event) => field.handleChange(event.target.value.replace(/\D/g, ""))}
            />
          </Field>
        )}
      </form.Field>

      <form.Field name="showServiceCharge">
        {(field) => (
          <SettingRow
            controlId="business-show-service-charge"
            label={dictionary.showServiceCharge}
            hint={dictionary.showServiceChargeHint}
            control={
              <Switch
                id="business-show-service-charge"
                checked={field.state.value}
                onChange={(value) => field.handleChange(value)}
              />
            }
          />
        )}
      </form.Field>

      <FieldRow>
        <TextField
          form={form}
          name="wifiName"
          label={dictionary.wifiName}
          placeholder="Milady Guest"
          hint={dictionary.wifiNameHint}
        />
        <TextField form={form} name="wifiPassword" label={dictionary.wifiPassword} hint={dictionary.wifiPasswordHint} />
      </FieldRow>
    </>
  );
};

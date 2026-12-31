import { settingsDictionary } from "@/entities/settings";
import { CURRENCIES, CURRENCY_SIGN, type Currency } from "@/shared/config/currency";
import { useDictionary } from "@/shared/i18n";
import { Input } from "@/shared/ui/controls/input";
import { Field } from "@/shared/ui/form/field";
import { Dropdown, MenuItem } from "@/shared/ui/overlays/dropdown";
import type { SettingsForm } from "../../model/use-settings-form";
import { SettingCheck } from "./setting-check";

// «KZT, ₸»
const toLabel = (currency: Currency) => `${currency}, ${CURRENCY_SIGN[currency]}`;

// Принимаем ли заказы, куда они приходят и в чём цены
export const OrdersTab = ({ form }: { form: SettingsForm }) => {
  const dictionary = useDictionary(settingsDictionary);

  return (
    <>
      <SettingCheck
        form={form}
        name="acceptsOrders"
        label={dictionary.acceptsOrders}
        hint={dictionary.acceptsOrdersHint}
      />

      <form.Field name="orderPhone">
        {(field) => (
          <Field label={dictionary.orderPhone} htmlFor="settings-order-phone" hint={dictionary.orderPhoneHint}>
            <Input
              id="settings-order-phone"
              type="tel"
              autoComplete="off"
              value={field.state.value}
              placeholder="+7 700 000 00 00"
              invalid={field.state.meta.errors.length > 0}
              onChange={(event) => field.handleChange(event.target.value)}
            />
          </Field>
        )}
      </form.Field>

      <form.Field name="currency">
        {(field) => (
          <Field label={dictionary.currency} hint={dictionary.currencyHint}>
            <Dropdown label={toLabel(field.state.value)} variant="block" textCase="none">
              {(close) =>
                CURRENCIES.map((currency) => (
                  <MenuItem
                    key={currency}
                    checked={currency === field.state.value}
                    onClick={() => {
                      field.handleChange(currency);
                      close();
                    }}
                  >
                    {toLabel(currency)}
                  </MenuItem>
                ))
              }
            </Dropdown>
          </Field>
        )}
      </form.Field>
    </>
  );
};

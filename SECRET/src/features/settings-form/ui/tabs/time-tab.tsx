import { settingsDictionary } from "@/entities/settings";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { fillText, formatText, formatZoneTime } from "@/shared/lib/formatters";
import { Field } from "@/shared/ui/form/field";
import { Dropdown, MenuItem, MenuOptions } from "@/shared/ui/overlays/dropdown";
import { TIME_ZONES } from "../../model/time-zones.config";
import type { SettingsForm } from "../../model/use-settings-form";

// По какому времени живёт магазин
export const TimeTab = ({ form }: { form: SettingsForm }) => {
  const dictionary = useDictionary(settingsDictionary);
  const options = TIME_ZONES.map((timeZone) => ({ timeZone, city: dictionary.cities[timeZone] }));
  // Пояс, которого нет в списке, показываем как есть
  const cityOf = (value: string) => {
    const city = options.find(({ timeZone }) => timeZone === value)?.city;
    return city ? formatText(city, TEXT_CASE.name) : value;
  };

  return (
    <form.Field name="timeZone">
      {(field) => (
        <Field label={dictionary.timeZone} hint={dictionary.timeZoneHint}>
          <Dropdown
            label={fillText(dictionary.timeZoneNow, { city: cityOf(field.state.value), time: formatZoneTime(field.state.value) })}
            variant="block"
            textCase="none"
            invalid={field.state.meta.errors.length > 0}
          >
            {(close) => (
              <MenuOptions options={options} getText={({ city }) => city} placeholder={dictionary.findCity}>
                {({ timeZone, city }) => (
                  <MenuItem
                    key={timeZone}
                    checked={timeZone === field.state.value}
                    hint={formatZoneTime(timeZone)}
                    onClick={() => {
                      field.handleChange(timeZone);
                      close();
                    }}
                  >
                    {city}
                  </MenuItem>
                )}
              </MenuOptions>
            )}
          </Dropdown>
        </Field>
      )}
    </form.Field>
  );
};

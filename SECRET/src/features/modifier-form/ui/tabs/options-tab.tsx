import { useStore } from "@tanstack/react-form";
import { Plus } from "lucide-react";
import { modifierDictionary } from "@/entities/modifier";
import { commonDictionary } from "@/shared/config/dictionary";
import { ICON_SIZE, ICON_STROKE } from "@/shared/config/icon";
import { CURRENCY_SIGN } from "@/shared/config/currency";
import type { Locale } from "@/shared/config/locale";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useCurrency, useDictionary } from "@/shared/i18n";
import { fillText, formatText } from "@/shared/lib/formatters";
import { Button } from "@/shared/ui/controls/button";
import { EditableList } from "@/shared/ui/form/editable-list";
import { FormActions } from "@/shared/ui/form/form-actions";
import { LocaleSwitch } from "@/shared/ui/form/locale-switch";
import { createOption } from "../../model/modifier-form.schema";
import type { ModifierForm } from "../../model/use-modifier-form";
import { OptionRow } from "./option-row";

type OptionsTabProps = {
  form: ModifierForm;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  // Язык названия, которое подсказываем, пока нет перевода
  defaultLocale: Locale;
};

// Варианты в том порядке, в котором их увидит покупатель
export const OptionsTab = ({ form, locale, onLocaleChange, defaultLocale }: OptionsTabProps) => {
  const dictionary = useDictionary(modifierDictionary);
  const common = useDictionary(commonDictionary);
  const currency = useCurrency();
  const options = useStore(form.store, (state) => state.values.options);

  return (
    <>
      <EditableList
        title={
          <>
            {formatText(common.fields.name, TEXT_CASE.label)}
            <LocaleSwitch
              locale={locale}
              onLocaleChange={onLocaleChange}
              align="start"
            />
          </>
        }
        valueTitle={formatText(fillText(dictionary.surcharge, { sign: CURRENCY_SIGN[currency] }), TEXT_CASE.label)}
      >
        {options.map((option, index) => (
          <OptionRow
            key={option.key}
            form={form}
            option={option}
            index={index}
            isLast={index === options.length - 1}
            locale={locale}
            defaultLocale={defaultLocale}
          />
        ))}
      </EditableList>

      <FormActions>
        <Button onClick={() => form.pushFieldValue("options", createOption())}>
          <Plus size={ICON_SIZE.medium} strokeWidth={ICON_STROKE.bold} />
          {dictionary.addOption}
        </Button>
      </FormActions>
    </>
  );
};

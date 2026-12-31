import { LOCALES, LOCALE_LABEL, type Locale } from "@/shared/config/locale";
import { Dropdown, MenuItem } from "../../overlays/dropdown";

type LocaleSwitchProps = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  align?: "start" | "end";
  // Пояснение у языка, например «нет названия»
  getHint?: (locale: Locale) => string | undefined;
};

// На каком языке сейчас вводим тексты
export const LocaleSwitch = ({ locale, onLocaleChange, align = "end", getHint }: LocaleSwitchProps) => (
  <Dropdown label={LOCALE_LABEL[locale]} align={align} variant="compact">
    {(close) =>
      LOCALES.map((value) => (
        <MenuItem
          key={value}
          checked={locale === value}
          hint={getHint?.(value)}
          onClick={() => {
            onLocaleChange(value);
            close();
          }}
        >
          {LOCALE_LABEL[value]}
        </MenuItem>
      ))
    }
  </Dropdown>
);

import type { ReactNode } from "react";
import type { Locale } from "@/shared/config/locale";
import "./localized-fields.css";

type LocalePanelProps = {
  // Язык этих полей и язык, который выбран сейчас
  value: Locale;
  locale: Locale;
  children: ReactNode;
};

// Поля одного языка. Смонтированы поля всех языков, виден выбранный:
// иначе ошибка поля другого языка терялась бы
export const LocalePanel = ({ value, locale, children }: LocalePanelProps) => (
  <div className="localized-fields-locale" hidden={value !== locale}>
    {children}
  </div>
);

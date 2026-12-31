"use client";

import "@/shared/styles";

import { usePathname } from "next/navigation";
import { DICTIONARIES } from "@/shared/config/dictionary";
import { FALLBACK_LOCALE } from "@/shared/config/locale";
import { formatText } from "@/shared/lib/formatters";
import { splitLocalePath } from "@/shared/lib/locale-path";
import { PrimaryButton } from "@/shared/ui/controls/primary-button";
import { MessagePage } from "@/shared/ui/templates/message-page";
import { FONT_CLASS } from "./fonts";

// Заменяет весь сайт, когда страницу собрать не удалось, например API не отвечает.
// Настройки в этот момент недоступны, поэтому язык только из адреса
const GlobalError = () => {
  const locale = splitLocalePath(usePathname()).locale ?? FALLBACK_LOCALE;
  const { error, errorText, retry } = DICTIONARIES[locale];

  return (
    <html lang={locale} translate="no" className={FONT_CLASS}>
      <body>
        <title>{formatText(error)}</title>
        <MessagePage
          title={error}
          text={errorText}
          action={<PrimaryButton onClick={() => window.location.reload()}>{retry}</PrimaryButton>}
        />
      </body>
    </html>
  );
};

export default GlobalError;

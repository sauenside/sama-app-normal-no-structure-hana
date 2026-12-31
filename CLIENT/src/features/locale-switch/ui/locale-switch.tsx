"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Check, ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import { ICON_SIZE } from "@/shared/config/icon";
import { LOCALE_LABEL, type Locale } from "@/shared/config/locale";
import { formatText } from "@/shared/lib/formatters";
import { useEscape } from "@/shared/lib/hooks";
import { splitLocalePath, toLocalePath } from "@/shared/lib/locale-path";
import { useLocale } from "@/shared/providers";
import { HoverLink } from "@/shared/ui/primitives/hover-link";
import { LocaleFlag } from "./locale-flag";
import "./locale-switch.css";

// Та же страница на другом языке. С одним языком выбирать не из чего
export const LocaleSwitch = ({ locales }: { locales: Locale[] }) => {
  const { locale: current, defaultLocale } = useLocale();
  const { path } = splitLocalePath(usePathname());
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  // Список закрывается клавишей Esc и нажатием мимо него
  useEscape(() => setIsOpen(false));
  useEffect(() => {
    if (!isOpen) return;

    const closeOutside = ({ target }: PointerEvent) => {
      if (target instanceof Node && !containerRef.current?.contains(target)) setIsOpen(false);
    };

    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [isOpen]);

  if (locales.length < 2) return null;

  return (
    <div ref={containerRef} className={clsx("locale-switch", isOpen && "is-open")}>
      <button type="button" className="locale-switch-button" onClick={() => setIsOpen(!isOpen)}>
        <LocaleFlag locale={current} />
        <ChevronDown size={ICON_SIZE.small} />
      </button>
      {isOpen && (
        <div className="locale-switch-menu">
          {locales.map((locale) => (
            <HoverLink
              key={locale}
              href={toLocalePath(path, locale, defaultLocale)}
              className={clsx("locale-switch-item", locale === current && "is-active")}
              onClick={() => setIsOpen(false)}
            >
              <LocaleFlag locale={locale} />
              {formatText(LOCALE_LABEL[locale])}
              {locale === current && <Check size={ICON_SIZE.medium} />}
            </HoverLink>
          ))}
        </div>
      )}
    </div>
  );
};

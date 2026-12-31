import { useState } from "react";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import { LocaleFlag } from "@/features/locale-switch";
import { ICON_SIZE } from "@/shared/config/icon";
import { LOCALE_LABEL, type Locale } from "@/shared/config/locale";
import { formatText } from "@/shared/lib/formatters";
import { splitLocalePath, toLocalePath } from "@/shared/lib/locale-path";
import { useLocale } from "@/shared/providers";
import { HoverLink } from "@/shared/ui/primitives/hover-link";

type SidebarLocalesProps = {
  locales: Locale[];
  onSelect: () => void;
};

// Язык такой же строкой, как разделы, остальные языки раскрываются под ней. С одним языком выбирать не из чего
export const SidebarLocales = ({ locales, onSelect }: SidebarLocalesProps) => {
  const { locale: current, defaultLocale } = useLocale();
  const { path } = splitLocalePath(usePathname());
  const [isOpen, setIsOpen] = useState(false);

  if (locales.length < 2) return null;

  return (
    <div className={clsx("sidebar-locales", isOpen && "is-open")}>
      <button type="button" className="sidebar-item" onClick={() => setIsOpen(!isOpen)}>
        <LocaleFlag locale={current} />
        <div className="sidebar-item-label">{formatText(LOCALE_LABEL[current])}</div>
        <ChevronDown size={ICON_SIZE.small} />
      </button>
      {isOpen &&
        locales
          .filter((locale) => locale !== current)
          .map((locale) => (
            <HoverLink
              key={locale}
              href={toLocalePath(path, locale, defaultLocale)}
              className="sidebar-item"
              onClick={() => {
                setIsOpen(false);
                onSelect();
              }}
            >
              <LocaleFlag locale={locale} />
              <div className="sidebar-item-label">{formatText(LOCALE_LABEL[locale])}</div>
            </HoverLink>
          ))}
    </div>
  );
};

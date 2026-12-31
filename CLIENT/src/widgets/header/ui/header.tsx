"use client";

import type { ReactNode } from "react";
import { ShoppingBag } from "lucide-react";
import { usePathname } from "next/navigation";
import { countItems, useCartStore } from "@/entities/cart";
import { LocaleSwitch } from "@/features/locale-switch";
import { ICON_SIZE } from "@/shared/config/icon";
import type { Locale } from "@/shared/config/locale";
import type { NameAnimation } from "@/shared/config/name-animation";
import { ROUTES } from "@/shared/config/routes";
import { splitLocalePath } from "@/shared/lib/locale-path";
import { useLocale } from "@/shared/providers";
import { BackButton } from "@/shared/ui/controls/back-button";
import { AnimatedText } from "@/shared/ui/primitives/animated-text";
import { PageLink } from "@/shared/ui/primitives/page-link";
import { useHideOnScroll } from "../model/use-hide-on-scroll";
import "./header.css";

type HeaderProps = {
  // Кнопка боковой панели, видна на телефоне
  start: ReactNode;
  siteName: string;
  nameAnimation: NameAnimation;
  locales: Locale[];
};

// На компьютере вместо кнопки панели «назад», и языки тоже здесь: на телефоне они в самой панели
export const Header = ({ start, siteName, nameAnimation, locales }: HeaderProps) => {
  const { toPath } = useLocale();
  const { path } = splitLocalePath(usePathname());
  const count = useCartStore(countItems);
  useHideOnScroll();

  return (
    <div className="header">
      <div className="header-start">
        {start}
        {path !== ROUTES.menu && <BackButton />}
      </div>
      <PageLink href={toPath(ROUTES.menu)} className="header-title">
        <AnimatedText animation={nameAnimation}>{siteName}</AnimatedText>
      </PageLink>
      <div className="header-end">
        <LocaleSwitch locales={locales} />
        {count > 0 && (
          <PageLink href={toPath(ROUTES.cart)} className="header-count">
            {count}
          </PageLink>
        )}
        {count > 0 && <div className="header-line" />}
        <PageLink href={toPath(ROUTES.cart)} className="header-cart">
          <ShoppingBag size={ICON_SIZE.large} />
        </PageLink>
      </div>
    </div>
  );
};

"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { ChevronLeft, Zap } from "lucide-react";
import { commonDictionary } from "@/shared/config/dictionary";
import { ICON_SIZE } from "@/shared/config/icon";
import { findActive } from "@/shared/config/navigation";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { IconButton } from "@/shared/ui/controls/icon-button";
import { useCustomHeaderTitle } from "../model/header.store";
import "./header.css";

type HeaderProps = {
  start: ReactNode;
};

const HeaderTitle = () => {
  const common = useDictionary(commonDictionary);
  const custom = useCustomHeaderTitle();
  const item = findActive(usePathname())?.item;

  return (
    <div className="header-title">
      {formatText(custom?.title ?? (item ? common.pages[item.key] : ""), TEXT_CASE.title)}
    </div>
  );
};

export const Header = ({ start }: HeaderProps) => {
  const backHref = useCustomHeaderTitle()?.backHref;

  return (
    <div className={clsx("header", backHref && "has-back")}>
      {backHref ? (
        <Link href={backHref} className="header-back-link">
          <ChevronLeft size={ICON_SIZE.large} />
        </Link>
      ) : (
        <div className="header-start">{start}</div>
      )}
      <HeaderTitle />
      <IconButton>
        <Zap size={ICON_SIZE.medium} />
      </IconButton>
    </div>
  );
};

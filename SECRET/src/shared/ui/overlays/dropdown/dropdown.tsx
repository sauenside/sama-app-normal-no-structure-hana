"use client";

import { useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import clsx from "clsx";
import { formatChildren, type TextCase } from "@/shared/lib/formatters";
import { useClickOutside, useEscape } from "@/shared/lib/hooks";
import "./dropdown.css";

type DropdownProps = {
  label: ReactNode;
  icon?: ReactNode;
  badge?: number;
  active?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  align?: "start" | "end";
  // compact — маленькая кнопка в заголовке группы; block — поле формы во всю ширину
  variant?: "default" | "compact" | "block";
  // Свой регистр подписи; по умолчанию — TEXT_CASE.button
  textCase?: TextCase;
  className?: string;
  children: (close: () => void) => ReactNode;
};

export const Dropdown = ({
  label,
  icon,
  badge,
  active,
  disabled,
  invalid,
  align = "start",
  variant = "default",
  textCase = TEXT_CASE.button,
  className,
  children,
}: DropdownProps) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);

  useClickOutside(ref, close, open);
  useEscape(close, { enabled: open, capture: true });

  return (
    <div
      ref={ref}
      className={clsx("dropdown", variant !== "default" && `dropdown-${variant}`, open && "is-open", className)}
    >
      <button
        type="button"
        className={clsx(
          "dropdown-button",
          open && "is-open",
          (active || !!badge) && "has-value",
          !!icon && "has-icon",
          invalid && "is-invalid",
        )}
        disabled={disabled}
        onClick={() => setOpen((value) => !value)}
      >
        {icon}
        <div className="dropdown-label">{formatChildren(label, textCase)}</div>
        {badge ? <div className="dropdown-badge">{badge}</div> : null}
        <ChevronDown size={ICON_SIZE.small} className="dropdown-chevron" />
      </button>
      {/* Якорь нулевой высоты: меню выпадает под кнопку поверх контента без top/left */}
      {open && !disabled && (
        <div className={clsx("dropdown-anchor", `dropdown-anchor-${align}`)}>
          <div className="dropdown-menu">
            {children(close)}
          </div>
        </div>
      )}
    </div>
  );
};

"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import { ICON_SIZE } from "@/shared/config/icon";
import { formatText } from "@/shared/lib/formatters";
import "./collapse.css";

type CollapseProps = {
  title: string;
  isOpenAtStart?: boolean;
  children: ReactNode;
};

export const Collapse = ({ title, isOpenAtStart = false, children }: CollapseProps) => {
  const [isOpen, setIsOpen] = useState(isOpenAtStart);

  return (
    <div className={clsx("collapse", isOpen && "is-open")}>
      <button type="button" className="collapse-head" onClick={() => setIsOpen(!isOpen)}>
        {formatText(title)}
        <ChevronDown size={ICON_SIZE.medium} />
      </button>
      <div className="collapse-content">{children}</div>
    </div>
  );
};

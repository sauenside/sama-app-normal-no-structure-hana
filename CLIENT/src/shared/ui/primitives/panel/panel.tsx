import type { ReactNode } from "react";
import clsx from "clsx";
import { formatText } from "@/shared/lib/formatters";
import "./panel.css";

type PanelProps = {
  title: string;
  // Занимает два ряда: строк в нём больше, чем у соседей
  isTall?: boolean;
  children: ReactNode;
};

// Белый блок с названием. Несколько штук кладут в блок с классом panels
export const Panel = ({ title, isTall, children }: PanelProps) => (
  <div className={clsx("panel", isTall && "is-tall")}>
    <div className="panel-title">{formatText(title)}</div>
    {children}
  </div>
);

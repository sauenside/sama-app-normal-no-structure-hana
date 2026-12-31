import clsx from "clsx";
import { formatText } from "@/shared/lib/formatters";
import "./status.css";

// Точка и слово: зелёная, если сейчас работает
export const Status = ({ isActive, children }: { isActive: boolean; children: string }) => (
  <div className={clsx("status", isActive && "is-active")}>{formatText(children)}</div>
);

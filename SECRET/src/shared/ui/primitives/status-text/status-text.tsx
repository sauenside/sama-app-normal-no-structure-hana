import clsx from "clsx";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { Dot, type DotTone } from "../dot";
import "./status-text.css";

type StatusTextProps = {
  tone: DotTone;
  children: string;
};

// Состояние записи: цветная точка и подпись, «● Доступна»
export const StatusText = ({ tone, children }: StatusTextProps) => (
  <div className={clsx("status-text", tone === "muted" && "is-muted")}>
    <Dot tone={tone} />
    {formatText(children, TEXT_CASE.label)}
  </div>
);

import clsx from "clsx";
import { formatText } from "@/shared/lib/formatters";
import "./facts.css";

export type Fact = {
  id: string;
  name: string;
  value: string;
  // Выделено среди остальных, например сегодняшний день
  isActive?: boolean;
};

// Строки «название — значение»
export const Facts = ({ facts }: { facts: Fact[] }) => (
  <div className="facts">
    {facts.map(({ id, name, value, isActive }) => (
      <div key={id} className={clsx("fact", isActive && "is-active")}>
        <div className="fact-name">{formatText(name)}</div>
        <div>{value}</div>
      </div>
    ))}
  </div>
);

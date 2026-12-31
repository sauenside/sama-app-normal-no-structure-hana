import clsx from "clsx";
import { formatText } from "@/shared/lib/formatters";
import "./button.css";

type ButtonProps = {
  isActive?: boolean;
  onClick: () => void;
  children: string;
};

export const Button = ({ isActive, onClick, children }: ButtonProps) => (
  <button type="button" className={clsx("button", isActive && "is-active")} onClick={onClick}>
    {formatText(children)}
  </button>
);

import type { ReactNode } from "react";
import clsx from "clsx";
import "./icon-button.css";

type IconButtonProps = {
  className?: string;
  isActive?: boolean;
  onClick: () => void;
  onMouseEnter?: () => void;
  children: ReactNode;
};

export const IconButton = ({ className, isActive, onClick, onMouseEnter, children }: IconButtonProps) => (
  <button
    type="button"
    className={clsx("icon-button", isActive && "is-active", className)}
    onClick={onClick}
    onMouseEnter={onMouseEnter}
  >
    {children}
  </button>
);

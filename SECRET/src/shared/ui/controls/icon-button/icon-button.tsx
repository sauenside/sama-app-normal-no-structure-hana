import type { ButtonHTMLAttributes } from "react";
import clsx from "clsx";
import "./icon-button.css";

type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "title"> & {
  size?: "md" | "sm";
};

export const IconButton = ({ size = "md", type = "button", className, ...props }: IconButtonProps) => (
  <button
    type={type}
    className={clsx("icon-button", size === "sm" && "icon-button-sm", className)}
    {...props}
  />
);

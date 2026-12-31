import type { InputHTMLAttributes } from "react";
import { TEXT_CASE } from "@/shared/config/text-case";
import clsx from "clsx";
import { formatText, type TextCase } from "@/shared/lib/formatters";
import { TEXT_BOX_CLASS } from "../text-box";
import "./input.css";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  // Узкое поле с числом справа, например «Позиция»
  compact?: boolean;
  invalid?: boolean;
  // Регистр плейсхолдера; по умолчанию — TEXT_CASE.hint
  textCase?: TextCase;
};

export const Input = ({ compact, invalid, textCase = TEXT_CASE.hint, placeholder, className, value, ...props }: InputProps) => (
  <input
    className={clsx(TEXT_BOX_CLASS, "input", compact && "input-compact", invalid && "is-invalid", className)}
    placeholder={placeholder && formatText(placeholder, textCase)}
    // Пустое числовое поле хранится в форме как NaN, React такое значение не принимает
    value={Number.isNaN(value) ? "" : value}
    {...props}
  />
);

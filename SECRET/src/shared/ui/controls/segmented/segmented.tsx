import clsx from "clsx";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import "./segmented.css";

// Столько вариантов помещается в одну строку на телефоне
const ROW_MAX = 3;

type SegmentedProps<T extends string> = {
  options: ReadonlyArray<{ value: T; label: string }>;
  value: T;
  disabled?: boolean;
  onChange: (value: T) => void;
};

export const Segmented = <T extends string>({
  options,
  value,
  disabled,
  onChange,
}: SegmentedProps<T>) => (
  <div
    className={clsx("segmented", options.length > ROW_MAX && "is-long")}
  >
    {options.map(({ value: optionValue, label }) => (
      <button
        key={optionValue}
        type="button"
        disabled={disabled}
        className={clsx("segment", value === optionValue && "is-active")}
        onClick={() => onChange(optionValue)}
      >
        {formatText(label, TEXT_CASE.button)}
      </button>
    ))}
  </div>
);

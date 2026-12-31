import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { ICON_SIZE } from "@/shared/config/icon";
import "./stepper.css";

type StepperProps = {
  value: number;
  max: number;
  onChange: (value: number) => void;
};

// Количество от одного: кнопками или цифрами, 250 граммов по одному не нажать
export const Stepper = ({ value, max, onChange }: StepperProps) => {
  // Пока поле пустое или в нём ноль, наружу остаётся прежнее количество
  const [draft, setDraft] = useState<string | null>(null);

  const type = (text: string) => {
    const digits = text.replace(/\D/g, "");
    const next = Math.min(Number(digits), max);
    if (next < 1) return setDraft(digits);
    setDraft(null);
    onChange(next);
  };

  return (
    <div className="stepper">
      <button type="button" disabled={value <= 1} onClick={() => onChange(value - 1)}>
        <Minus size={ICON_SIZE.small} />
      </button>
      <input
        inputMode="numeric"
        autoComplete="off"
        value={draft ?? value}
        onChange={(event) => type(event.target.value)}
        onBlur={() => setDraft(null)}
      />
      <button type="button" disabled={value >= max} onClick={() => onChange(value + 1)}>
        <Plus size={ICON_SIZE.small} />
      </button>
    </div>
  );
};

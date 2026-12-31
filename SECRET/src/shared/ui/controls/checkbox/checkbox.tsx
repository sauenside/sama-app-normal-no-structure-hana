import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import "./checkbox.css";

type CheckboxProps = {
  // Нужен, когда подпись стоит отдельно и клик по ней должен переключать галочку
  id?: string;
  // Подпись справа от галочки: клик по ней тоже переключает
  label?: string;
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
};

export const Checkbox = ({ id, label, checked, disabled, onChange }: CheckboxProps) => {
  const input = (
    <input
      id={id}
      type="checkbox"
      className="checkbox"
      checked={checked}
      disabled={disabled}
      onChange={onChange}
    />
  );

  if (!label) return input;

  return (
    <label className="checkbox-label">
      {input}
      {formatText(label, TEXT_CASE.label)}
    </label>
  );
};

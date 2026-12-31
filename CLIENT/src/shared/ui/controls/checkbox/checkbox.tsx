import "./checkbox.css";

type CheckboxProps = {
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
};

// Выглядит так же, как в админке. Подпись стоит рядом внутри label: клик по ней тоже переключает
export const Checkbox = (props: CheckboxProps) => <input type="checkbox" className="checkbox" {...props} />;

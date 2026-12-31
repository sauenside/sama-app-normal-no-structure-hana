import { ColorDot } from "../../primitives/color-dot";
import "./color-input.css";

type ColorInputProps = {
  // Вид #rrggbb
  value: string;
  onChange: (value: string) => void;
};

// Кружок и код цвета; нажатие открывает палитру браузера, её поле лежит сверху прозрачным
export const ColorInput = ({ value, onChange }: ColorInputProps) => (
  <label className="color-input">
    <ColorDot color={value} />
    {value}
    <input
      type="color"
      className="color-input-control"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  </label>
);

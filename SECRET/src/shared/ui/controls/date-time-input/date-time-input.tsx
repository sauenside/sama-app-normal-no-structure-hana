import { INCOMPLETE_DATE } from "@/shared/lib/date-input";
import { Input } from "../input";

// Без предела год в поле можно ввести шестизначным
const MAX_DATE = "9999-12-31T23:59";

type DateTimeInputProps = {
  id: string;
  // Только время, без даты
  timeOnly?: boolean;
  // Местное время «2026-12-31T23:59» или «23:59», пустая строка или INCOMPLETE_DATE
  value: string;
  invalid?: boolean;
  onChange: (value: string) => void;
};

// Дата и время. Недописанную дату браузер отдаёт пустой строкой, и она сошла бы за «не указано»:
// при уходе с поля отмечаем её отдельно, чтобы форма показала ошибку
export const DateTimeInput = ({ id, timeOnly, value, invalid, onChange }: DateTimeInputProps) => (
  <Input
    id={id}
    type={timeOnly ? "time" : "datetime-local"}
    max={timeOnly ? undefined : MAX_DATE}
    value={value === INCOMPLETE_DATE ? "" : value}
    invalid={invalid}
    onChange={(event) => onChange(event.target.value)}
    onBlur={(event) => {
      const next = event.target.validity.badInput ? INCOMPLETE_DATE : event.target.value;
      if (next !== value) onChange(next);
    }}
  />
);

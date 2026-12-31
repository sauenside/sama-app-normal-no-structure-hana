import { Input } from "../../controls/input";

type MenuSearchProps = {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
};

// Поиск над длинным списком меню
export const MenuSearch = ({ value, placeholder, onChange }: MenuSearchProps) => (
  <div className="menu-search">
    <Input
      value={value}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={(event) => {
        // Enter не должен отправлять форму, внутри которой открыто меню
        if (event.key === "Enter") event.preventDefault();
      }}
    />
  </div>
);

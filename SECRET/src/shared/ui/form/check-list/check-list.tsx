import { toggleInOrder } from "@/shared/lib/collections";
import { Checkbox } from "../../controls/checkbox";
import "./check-list.css";

type CheckListItem = {
  id: string;
  label: string;
};

type CheckListProps = {
  items: CheckListItem[];
  selectedIds: string[];
  // Отмечены за нас, например родителем: снять их здесь нельзя
  lockedIds?: string[];
  // Выбранные приходят в порядке списка
  onChange: (selectedIds: string[]) => void;
};

// Выбор нескольких записей галочками
export const CheckList = ({ items, selectedIds, lockedIds = [], onChange }: CheckListProps) => {
  const allIds = items.map((item) => item.id);

  return (
    <div className="check-list">
      {items.map(({ id, label }) => {
        const isLocked = lockedIds.includes(id);

        return (
          <Checkbox
            key={id}
            label={label}
            checked={isLocked || selectedIds.includes(id)}
            disabled={isLocked}
            onChange={() => onChange(toggleInOrder(allIds, selectedIds, id))}
          />
        );
      })}
    </div>
  );
};

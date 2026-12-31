import { ArrowDown, ArrowUp, Trash } from "lucide-react";
import { ICON_SIZE } from "@/shared/config/icon";
import { IconButton } from "../../controls/icon-button";

export type EditableListButtonsProps = {
  // Нет, если порядок строк ничего не значит
  order?: {
    isFirst: boolean;
    isLast: boolean;
    onMoveUp: () => void;
    onMoveDown: () => void;
  };
  onRemove: () => void;
};

// Порядок и удаление строки
export const EditableListButtons = ({ order, onRemove }: EditableListButtonsProps) => (
  <div className="editable-list-buttons">
    {order && (
      <>
        <IconButton size="sm" disabled={order.isFirst} onClick={order.onMoveUp}>
          <ArrowUp size={ICON_SIZE.medium} />
        </IconButton>
        <IconButton size="sm" disabled={order.isLast} onClick={order.onMoveDown}>
          <ArrowDown size={ICON_SIZE.medium} />
        </IconButton>
      </>
    )}
    <IconButton size="sm" onClick={onRemove}>
      <Trash size={ICON_SIZE.medium} />
    </IconButton>
  </div>
);

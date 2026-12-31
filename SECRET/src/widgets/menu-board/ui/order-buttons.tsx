import { ArrowUpDown } from "lucide-react";
import { categoryDictionary } from "@/entities/category";
import { commonDictionary } from "@/shared/config/dictionary";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { Button } from "@/shared/ui/controls/button";
import type { MenuOrder } from "../model/use-menu-order";

type OrderButtonsProps = {
  order: MenuOrder;
  onStart: () => void;
};

// «Изменить порядок» превращается в «сохранить порядок», а слева появляется «отмена»
export const OrderButtons = ({ order, onStart }: OrderButtonsProps) => {
  const { board } = useDictionary(categoryDictionary);
  const common = useDictionary(commonDictionary);

  if (!order.isSorting) {
    return (
      <Button size="sm" onClick={onStart}>
        <ArrowUpDown size={ICON_SIZE.small} />
        {board.changeOrder}
      </Button>
    );
  }

  return (
    <div className="board-order-buttons">
      <Button size="sm" disabled={order.isSaving} onClick={order.cancel}>
        {common.cancel}
      </Button>
      <Button size="sm" variant="primary" disabled={order.isSaving} onClick={order.save}>
        {board.saveOrder}
      </Button>
    </div>
  );
};

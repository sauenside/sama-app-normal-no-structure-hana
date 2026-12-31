import type { ProductListItem } from "@/entities/product";
import { useLocale } from "@/shared/providers";
import { Button } from "@/shared/ui/controls/button";
import { ButtonRow } from "./button-row";

type LabelsProps = {
  labels: ProductListItem["labels"];
  activeId?: string;
  onSelect: (labelId: string | null) => void;
};

// Метки кнопками, выбирают одну. Повторное нажатие её снимает
export const Labels = ({ labels, activeId, onSelect }: LabelsProps) => {
  const { dictionary } = useLocale();

  if (labels.length === 0) return null;

  return (
    <ButtonRow title={dictionary.labels} activeId={activeId}>
      {labels.map(({ id, name }) => (
        <Button key={id} isActive={id === activeId} onClick={() => onSelect(id === activeId ? null : id)}>
          {name}
        </Button>
      ))}
    </ButtonRow>
  );
};

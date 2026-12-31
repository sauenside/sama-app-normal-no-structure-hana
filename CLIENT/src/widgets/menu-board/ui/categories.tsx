import clsx from "clsx";
import type { Category } from "@/entities/category";
import { formatText } from "@/shared/lib/formatters";
import { useLocale } from "@/shared/providers";
import { Hint } from "@/shared/ui/primitives/hint";
import { Thumb } from "@/shared/ui/primitives/thumb";
import { ButtonRow } from "./button-row";
import "./categories.css";

type CategoriesProps = {
  categories: Category[];
  activeId: string;
  onSelect: (id: string) => void;
};

// Корневые категории квадратами
export const Categories = ({ categories, activeId, onSelect }: CategoriesProps) => {
  const { dictionary } = useLocale();

  return (
    <ButtonRow title={dictionary.categories} activeId={activeId}>
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className={clsx("categories-item", category.id === activeId && "is-active", !category.isActive && "is-pale")}
          onClick={() => onSelect(category.id)}
        >
          <Thumb media={category} size="md" alt={category.name} />
          {formatText(category.name)}
          {!category.isActive && <Hint>{dictionary.closed}</Hint>}
        </button>
      ))}
    </ButtonRow>
  );
};

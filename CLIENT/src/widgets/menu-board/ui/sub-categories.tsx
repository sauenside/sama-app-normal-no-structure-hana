import { useLocale } from "@/shared/providers";
import { Button } from "@/shared/ui/controls/button";
import type { MenuSection } from "../model/menu-sections";
import { useSectionScroll } from "../model/use-section-scroll";
import { ButtonRow } from "./button-row";
import "./sub-categories.css";

// Подкатегории кнопками: нажатие прокручивает к их продуктам
export const SubCategories = ({ sections }: { sections: MenuSection[] }) => {
  const { dictionary } = useLocale();
  const { activeId, barRef, scrollToSection } = useSectionScroll(sections.map(({ id }) => id));

  return (
    <ButtonRow ref={barRef} title={dictionary.subcategories} activeId={activeId}>
      {sections.map(({ id, name }) => (
        <Button key={id} isActive={id === activeId} onClick={() => scrollToSection(id)}>
          {name}
        </Button>
      ))}
    </ButtonRow>
  );
};

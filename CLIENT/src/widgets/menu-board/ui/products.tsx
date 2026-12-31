import { formatText } from "@/shared/lib/formatters";
import type { MenuSection } from "../model/menu-sections";
import { toSectionId } from "../model/use-section-scroll";
import { Cards } from "./cards";
import "./products.css";

// Продукты категории: группа с названием и карточки под ним
export const Products = ({ sections }: { sections: MenuSection[] }) => (
  <div className="products">
    {sections.map(({ id, name, products }) => (
      <div key={id} id={toSectionId(id)} className="products-section">
        <div className="products-section-title">{formatText(name)}</div>
        <Cards products={products} />
      </div>
    ))}
  </div>
);

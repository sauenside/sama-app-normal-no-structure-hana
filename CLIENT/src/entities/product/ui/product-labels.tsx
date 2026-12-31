import { formatText } from "@/shared/lib/formatters";
import { ColorBadge } from "@/shared/ui/primitives/color-badge";
import type { Product } from "../model/product.schema";
import "./product-labels.css";

// Метки: «хит», «новинка»
export const ProductLabels = ({ labels }: Pick<Product, "labels">) =>
  labels.length > 0 && (
    <div className="product-labels">
      {labels.map(({ id, name, emoji, color }) => (
        <ColorBadge key={id} color={color} icon={emoji}>
          {formatText(name)}
        </ColorBadge>
      ))}
    </div>
  );

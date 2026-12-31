import type { Picture } from "@/shared/api/schemas";
import { getTone } from "@/shared/lib/color";
import { formatText } from "@/shared/lib/formatters";
import { HoverLink } from "@/shared/ui/primitives/hover-link";
import { Thumb } from "@/shared/ui/primitives/thumb";
import "./card.css";

type CardProps = {
  href: string;
  title: string;
  cover: Picture | null;
  // Номер цвета, если фото нет
  tone: number;
};

// Карточка страницы, которую открывают: крупное фото и название под ним.
// Без фото обложкой становится само название на цветном фоне. Несколько штук кладут в блок с классом cards
export const Card = ({ href, title, cover, tone }: CardProps) => (
  <HoverLink href={href} className="card">
    {cover ? (
      <>
        <Thumb media={{ mediaType: "PICTURE", emoji: null, picture: cover }} size="wide" alt={title} />
        <div className="card-title">{formatText(title)}</div>
      </>
    ) : (
      <div className="card-cover" style={{ background: getTone(tone) }}>
        {formatText(title)}
      </div>
    )}
  </HoverLink>
);

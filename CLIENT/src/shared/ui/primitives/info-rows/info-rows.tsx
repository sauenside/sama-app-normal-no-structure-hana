import { ChevronRight } from "lucide-react";
import { ICON_SIZE } from "@/shared/config/icon";
import { getLinkTarget } from "@/shared/lib/link-target";
import { Hint } from "@/shared/ui/primitives/hint";
import { IconBadge, type BadgeIcon } from "@/shared/ui/primitives/icon-badge";
import "./info-rows.css";

export type InfoRow = {
  id: string;
  icon: BadgeIcon;
  name: string;
  // Показывается как есть: почте и паролю первая заглавная не нужна
  value: string;
  // Вся строка нажимается: позвонить, написать, открыть карту
  href?: string;
};

const InfoRowContent = ({ icon, name, value }: InfoRow) => (
  <>
    <IconBadge icon={icon} />
    <div className="info-row-text">
      <div className="info-row-value">{value}</div>
      <Hint>{name}</Hint>
    </div>
  </>
);

// Крупное значение, под ним подпись, слева иконка
export const InfoRows = ({ rows }: { rows: InfoRow[] }) => (
  <div className="info-rows">
    {rows.map((row) =>
      row.href ? (
        <a key={row.id} href={row.href} target={getLinkTarget(row.href)} className="info-row">
          <InfoRowContent {...row} />
          <ChevronRight size={ICON_SIZE.medium} />
        </a>
      ) : (
        <div key={row.id} className="info-row">
          <InfoRowContent {...row} />
        </div>
      ),
    )}
  </div>
);

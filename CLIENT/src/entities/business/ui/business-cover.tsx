import type { CSSProperties } from "react";
import type { Dictionary } from "@/shared/config/dictionary";
import { formatText } from "@/shared/lib/formatters";
import { Cover } from "@/shared/ui/primitives/cover";
import { Thumb } from "@/shared/ui/primitives/thumb";
import type { Business } from "../model/business.schema";
import { BusinessStatus } from "./business-status";
import "./business-cover.css";

type BusinessCoverProps = {
  business: Business;
  dictionary: Dictionary;
  // Номер цвета, если фото нет
  tone: number;
  // Филиал этого сайта: крупнее, и фото грузится первым
  isMain?: boolean;
};

// Сколько букв в самом длинном слове: по нему подбирается размер названия
const toLongestWord = (name: string) => Math.max(...name.split(/[\s-]+/).map(({ length }) => length));

// Фото филиала с логотипом и названием. Без фото само название крупно на цветном фоне
export const BusinessCover = ({ business, dictionary, tone, isMain }: BusinessCoverProps) => {
  const { name, logo, cover } = business;

  return (
    <Cover className="business-cover" picture={cover} alt={name} tone={tone} isMain={isMain}>
      {logo && <Thumb media={{ mediaType: "PICTURE", emoji: null, picture: logo }} size="md" alt={name} />}
      <div className="business-cover-name" style={{ "--longest-word": toLongestWord(name) } as CSSProperties}>
        {formatText(name)}
      </div>
      <BusinessStatus business={business} dictionary={dictionary} />
    </Cover>
  );
};

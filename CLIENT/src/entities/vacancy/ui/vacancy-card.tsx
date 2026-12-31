import { ArrowRight } from "lucide-react";
import type { Currency } from "@/shared/config/currency";
import type { Dictionary } from "@/shared/config/dictionary";
import { ICON_SIZE } from "@/shared/config/icon";
import { formatText } from "@/shared/lib/formatters";
import { HoverLink } from "@/shared/ui/primitives/hover-link";
import { Tag } from "@/shared/ui/primitives/tag";
import { salaryLabel } from "../model/salary-label";
import type { Vacancy } from "../model/vacancy.schema";
import "./vacancy-card.css";

type VacancyCardProps = {
  href: string;
  vacancy: Vacancy;
  dictionary: Dictionary;
  currency: Currency;
};

export const VacancyCard = ({ href, vacancy, dictionary, currency }: VacancyCardProps) => (
  <HoverLink href={href} className="vacancy-card">
    <div className="vacancy-card-content">
      <div className="vacancy-card-name">{formatText(vacancy.name)}</div>
      <Tag>{dictionary.employmentTypes[vacancy.employmentType]}</Tag>
    </div>
    <div className="vacancy-card-salary">{formatText(salaryLabel(vacancy, dictionary, currency))}</div>
    <div className="vacancy-card-arrow">
      <ArrowRight size={ICON_SIZE.medium} />
    </div>
  </HoverLink>
);

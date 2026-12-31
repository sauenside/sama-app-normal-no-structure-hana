import type { Dictionary } from "@/shared/config/dictionary";
import { Status } from "@/shared/ui/primitives/status";
import type { Business } from "../model/business.schema";

type BusinessStatusProps = {
  business: Business;
  dictionary: Dictionary;
};

// «сейчас открыто». Без графика не знаем и ничего не пишем
export const BusinessStatus = ({ business: { isOpen }, dictionary }: BusinessStatusProps) =>
  isOpen !== null && <Status isActive={isOpen}>{isOpen ? dictionary.openNow : dictionary.closedNow}</Status>;

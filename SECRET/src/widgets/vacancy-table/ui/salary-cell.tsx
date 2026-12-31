import { salaryLabel, type Vacancy } from "@/entities/vacancy";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useCurrency, useLocale } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { TextCell } from "@/shared/ui/primitives/text-cell";

export const SalaryCell = ({ vacancy }: { vacancy: Vacancy }) => {
  const { amount, period } = salaryLabel(vacancy, useLocale(), useCurrency());

  return <TextCell hint={period}>{formatText(amount, TEXT_CASE.label)}</TextCell>;
};

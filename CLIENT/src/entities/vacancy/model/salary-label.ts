import type { Currency } from "@/shared/config/currency";
import type { Dictionary } from "@/shared/config/dictionary";
import { fillText, formatMoney } from "@/shared/lib/formatters";
import type { Vacancy } from "./vacancy.schema";

type Salary = Pick<Vacancy, "salaryFrom" | "salaryTo" | "salaryPeriod">;

const amountLabel = (
  { salaryFrom, salaryTo }: Salary,
  { priceFrom, salaryRange, salaryUpTo }: Dictionary,
  currency: Currency,
) => {
  if (salaryFrom === null) {
    return salaryTo === null ? null : fillText(salaryUpTo, { price: formatMoney(salaryTo, currency) });
  }
  if (salaryTo === null) return fillText(priceFrom, { price: formatMoney(salaryFrom, currency) });
  return salaryFrom === salaryTo
    ? formatMoney(salaryTo, currency)
    : fillText(salaryRange, { from: formatMoney(salaryFrom, currency), to: formatMoney(salaryTo, currency) });
};

// «от 250 000 ₸ до 300 000 ₸ за месяц»; не указана — «по договорённости»
export const salaryLabel = (salary: Salary, dictionary: Dictionary, currency: Currency) => {
  const amount = amountLabel(salary, dictionary, currency);
  return amount ? `${amount} ${dictionary.salaryPeriods[salary.salaryPeriod]}` : dictionary.salaryNegotiable;
};

import type { Currency } from "@/shared/config/currency";
import type { Locale } from "@/shared/config/locale";
import { fillText, formatMoney, formatNumber } from "@/shared/lib/formatters";
import { vacancyDictionary } from "../dictionary/vacancy.dictionary";
import type { Vacancy } from "./schemas";

type Salary = Pick<Vacancy, "salaryFrom" | "salaryTo" | "salaryPeriod">;

const amountLabel = ({ salaryFrom, salaryTo }: Salary, locale: Locale, currency: Currency) => {
  const { salaryRange } = vacancyDictionary[locale];
  if (salaryFrom === null) {
    return salaryTo === null ? undefined : fillText(salaryRange.until, { until: formatMoney(salaryTo, currency) });
  }
  if (salaryTo === null) return fillText(salaryRange.from, { from: formatMoney(salaryFrom, currency) });
  return salaryFrom === salaryTo
    ? formatMoney(salaryTo, currency)
    : fillText(salaryRange.between, { from: formatNumber(salaryFrom, locale), until: formatMoney(salaryTo, currency) });
};

// Зарплата: «от 250 000 до 300 000 ₸» и отдельно «за месяц»; не указана — «по договорённости» без срока
export const salaryLabel = (salary: Salary, locale: Locale, currency: Currency) => {
  const { salaryPeriods, salaryRange } = vacancyDictionary[locale];
  const amount = amountLabel(salary, locale, currency);
  return amount
    ? { amount, period: salaryPeriods[salary.salaryPeriod] }
    : { amount: salaryRange.negotiable, period: undefined };
};

import type { VacancyDictionary } from "./ru.dictionary";

export const en: VacancyDictionary = {
  nouns: {
    nominative: { one: "vacancy", other: "vacancies" },
    accusative: { one: "vacancy", other: "vacancies" },
  },
  total: "vacancies",
  empty: {
    title: "no vacancies yet",
    text: "create the first one, for example «barista» with a salary and a phone",
  },
  create: "create vacancy",
  created: "vacancy {name} created",
  searchPlaceholder: "search by name and address",

  employmentType: "employment",
  anyEmploymentType: "any",
  employmentTypes: {
    FULL_TIME: "full time",
    PART_TIME: "part time",
    TEMPORARY: "temporary",
    INTERNSHIP: "internship",
  },

  salary: "salary",
  salaryPeriods: {
    HOUR: "per hour",
    SHIFT: "per shift",
    MONTH: "per month",
  },
  salaryFrom: "salary from",
  salaryTo: "salary to",
  salaryFromLabel: "salary from, {sign}",
  salaryToLabel: "salary to, {sign}",
  salaryFromPlaceholder: "for example, 250000",
  salaryToPlaceholder: "for example, 300000",
  salaryPeriod: "salary is given",
  salaryHint: "you can fill in just one field, if both are empty, the site says «negotiable»",
  salaryRange: {
    from: "from {from}",
    until: "up to {until}",
    between: "from {from} to {until}",
    negotiable: "negotiable",
  },

  namePlaceholder: "for example, barista",
  descriptionPlaceholder: "duties, requirements, schedule, paragraphs are kept",
  slugHint: "part of the vacancy link, built from the name in the default language, can be changed",
  phoneHint: "people will call it or write to it on WhatsApp",
  contactName: "who to ask for",
  contactNameHint: "optional",
  contactNamePlaceholder: "Aigul, manager",
  showHint: "if the position is filled, turn this off, the vacancy disappears from the site",

  rules: {
    salary: "a whole number from 1, no more than {count} digits",
    salaryRange: "no less than in the «from» field",
  },
  errors: {
    VACANCY_NOT_FOUND: "vacancy not found, it may have been deleted",
    VACANCY_SLUG_TAKEN: "this address is already used by another vacancy",
  },
};

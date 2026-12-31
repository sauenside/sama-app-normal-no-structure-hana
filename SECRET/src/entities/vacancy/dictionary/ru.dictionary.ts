import type { Nouns } from "@/shared/config/dictionary";

const nouns: Nouns = {
  nominative: { one: "вакансия", few: "вакансии", other: "вакансий" },
  accusative: { one: "вакансию", few: "вакансии", other: "вакансий" },
};

export const ru = {
  nouns,
  total: "вакансий",
  empty: {
    title: "вакансий пока нет",
    text: "создайте первую, например «бариста» с зарплатой и телефоном",
  },
  create: "создать вакансию",
  created: "вакансия {name} создана",
  searchPlaceholder: "поиск по названию и адресу",

  employmentType: "занятость",
  anyEmploymentType: "любая",
  employmentTypes: {
    FULL_TIME: "полный день",
    PART_TIME: "подработка",
    TEMPORARY: "временная",
    INTERNSHIP: "стажировка",
  },

  salary: "зарплата",
  salaryPeriods: {
    HOUR: "за час",
    SHIFT: "за смену",
    MONTH: "за месяц",
  },
  salaryFrom: "зарплата от",
  salaryTo: "зарплата до",
  salaryFromLabel: "зарплата от, {sign}",
  salaryToLabel: "зарплата до, {sign}",
  salaryFromPlaceholder: "например, 250000",
  salaryToPlaceholder: "например, 300000",
  salaryPeriod: "зарплата указана",
  salaryHint: "можно заполнить одно поле, а если оба пустые, на сайте будет «по договорённости»",
  salaryRange: {
    from: "от {from}",
    until: "до {until}",
    between: "от {from} до {until}",
    negotiable: "по договорённости",
  },

  namePlaceholder: "например, бариста",
  descriptionPlaceholder: "обязанности, требования, график, абзацы сохранятся",
  slugHint: "часть ссылки на вакансию, собирается из названия на языке по умолчанию, можно изменить",
  phoneHint: "по нему позвонят или напишут в WhatsApp",
  contactName: "кого спросить",
  contactNameHint: "необязательно",
  contactNamePlaceholder: "Айгуль, управляющая",
  showHint: "если набор закрыт, выключите, вакансия исчезнет с сайта",

  rules: {
    salary: "целое число от 1, не длиннее {count} цифр",
    salaryRange: "не меньше, чем в поле «от»",
  },
  errors: {
    VACANCY_NOT_FOUND: "вакансия не найдена, возможно, её уже удалили",
    VACANCY_SLUG_TAKEN: "этот адрес уже занят другой вакансией",
  },
};

export type VacancyDictionary = typeof ru;

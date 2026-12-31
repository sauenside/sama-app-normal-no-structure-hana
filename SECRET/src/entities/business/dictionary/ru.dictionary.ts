import type { Nouns } from "@/shared/config/dictionary";

const nouns: Nouns = {
  nominative: { one: "филиал", few: "филиала", other: "филиалов" },
  accusative: { one: "филиал", few: "филиала", other: "филиалов" },
};

export const ru = {
  nouns,
  empty: {
    title: "филиалов пока нет",
    text: "создайте первый, он станет филиалом по умолчанию",
  },
  create: "создать филиал",
  created: "филиал {name} создан",
  deleteRule: "филиал по умолчанию удалить нельзя",

  tabs: {
    links: "соцсети",
    schedule: "график",
    service: "сервис",
  },
  weekdays: {
    MONDAY: "понедельник",
    TUESDAY: "вторник",
    WEDNESDAY: "среда",
    THURSDAY: "четверг",
    FRIDAY: "пятница",
    SATURDAY: "суббота",
    SUNDAY: "воскресенье",
  },

  namePlaceholder: "например, Milady на Абая",
  descriptionPlaceholder: "коротко о вас, покупатели увидят это на сайте",

  logo: "логотип",
  logoHint: "квадрат от 512 px",
  removeLogo: "убрать логотип",
  cover: "обложка",
  coverHint: "горизонтальная от 1200 px",
  removeCover: "убрать обложку",

  phones: "телефоны",
  phonesHint: "первый номер основной, порядок меняется стрелками",
  addPhone: "добавить телефон",
  email: "почта",
  address: "адрес",
  noAddress: "нет адреса",
  addressPlaceholder: "например, Алматы, проспект Абая 10",
  mapUrl: "ссылка на карту",
  mapUrlHint: "2GIS, Google или Яндекс Карты",
  siteUrl: "сайт филиала",
  siteUrlHint: "у каждого филиала свой сайт и свой каталог, сюда попадёт покупатель, если выберет этот филиал",

  scheduleHint: "день без времени выходной, а одинаковое начало и конец означают круглосуточно",
  dayOff: "выходной",
  allDay: "круглосуточно",
  untilNextDay: "до следующего дня",
  copyMonday: "все дни как понедельник",

  serviceCharge: "обслуживание",
  serviceChargeLabel: "обслуживание, %",
  serviceChargeHint: "цены от него не меняются, но в корзине покупатель может посчитать сумму с обслуживанием",
  showServiceCharge: "показывать обслуживание на сайте",
  showServiceChargeHint: "если выключить, процент сохранится здесь, а покупатели его не увидят",
  serviceChargePlaceholder: "например, 10",
  wifiName: "название Wi-Fi",
  wifiNameHint: "указывайте только гостевую сеть",
  wifiPassword: "пароль Wi-Fi",
  wifiPasswordHint: "его увидят все, кто откроет сайт",

  showHint: "если выключить, филиал исчезнет с сайта",
  isDefault: "филиал по умолчанию",
  isDefaultHint: "его название, логотип и контакты сайт показывает первыми",
  isDefaultLockedHint: "чтобы сменить, включите это у другого филиала",
  defaultMark: "по умолчанию",

  rules: {
    email: "например, hello@milady.com",
    url: "вставьте ссылку целиком",
    serviceCharge: "целое число от 1 до {count}",
    wifiName: "укажите название сети",
    phone: "телефон {number}: {message}",
  },
  errors: {
    BUSINESS_NOT_FOUND: "филиал не найден, возможно, его уже удалили",
    BUSINESS_DEFAULT_REQUIRED: "сначала сделайте таким другой филиал",
    BUSINESS_DEFAULT_HIDDEN: "филиал по умолчанию скрыть нельзя",
    BUSINESS_DEFAULT_DELETED: "филиал по умолчанию удалить нельзя, сначала сделайте таким другой",
  },
};

export type BusinessDictionary = typeof ru;

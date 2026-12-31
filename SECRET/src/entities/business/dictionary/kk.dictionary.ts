import type { BusinessDictionary } from "./ru.dictionary";

export const kk: BusinessDictionary = {
  nouns: {
    nominative: { other: "филиал" },
    accusative: { other: "филиалды" },
  },
  empty: {
    title: "филиалдар әлі жоқ",
    text: "біріншісін құрыңыз, ол әдепкі филиал болады",
  },
  create: "филиал құру",
  created: "{name} филиалы құрылды",
  deleteRule: "әдепкі филиалды жоюға болмайды",

  tabs: {
    links: "әлеуметтік желілер",
    schedule: "жұмыс кестесі",
    service: "сервис",
  },
  weekdays: {
    MONDAY: "дүйсенбі",
    TUESDAY: "сейсенбі",
    WEDNESDAY: "сәрсенбі",
    THURSDAY: "бейсенбі",
    FRIDAY: "жұма",
    SATURDAY: "сенбі",
    SUNDAY: "жексенбі",
  },

  namePlaceholder: "мысалы, Абайдағы Milady",
  descriptionPlaceholder: "өзіңіз туралы қысқаша, сатып алушылар мұны сайттан көреді",

  logo: "логотип",
  logoHint: "шаршы, 512 px бастап",
  removeLogo: "логотипті алып тастау",
  cover: "мұқаба",
  coverHint: "көлденең, 1200 px бастап",
  removeCover: "мұқабаны алып тастау",

  phones: "телефондар",
  phonesHint: "бірінші нөмір негізгі, ретін көрсеткілермен өзгертуге болады",
  addPhone: "телефон қосу",
  email: "пошта",
  address: "мекенжай",
  noAddress: "мекенжай жоқ",
  addressPlaceholder: "мысалы, Алматы, Абай даңғылы 10",
  mapUrl: "картаға сілтеме",
  mapUrlHint: "2GIS, Google немесе Яндекс Карталар",
  siteUrl: "филиал сайты",
  siteUrlHint: "әр филиалдың өз сайты мен өз каталогы бар, осы филиалды таңдаған сатып алушы осында өтеді",

  scheduleHint: "уақыты жоқ күн демалыс, ал басы мен соңы бірдей болса, тәулік бойы дегенді білдіреді",
  dayOff: "демалыс",
  allDay: "тәулік бойы",
  untilNextDay: "келесі күнге дейін",
  copyMonday: "барлық күн дүйсенбідегідей",

  serviceCharge: "қызмет көрсету",
  serviceChargeLabel: "қызмет көрсету, %",
  serviceChargeHint: "бағалар өзгермейді, бірақ сатып алушы себетте қызмет көрсетумен қоса есептей алады",
  showServiceCharge: "қызмет көрсету пайызын сайтта көрсету",
  showServiceChargeHint: "өшірілсе, пайыз осында сақталады, ал сатып алушылар оны көрмейді",
  serviceChargePlaceholder: "мысалы, 10",
  wifiName: "Wi-Fi атауы",
  wifiNameHint: "тек қонақтарға арналған желіні көрсетіңіз",
  wifiPassword: "Wi-Fi құпиясөзі",
  wifiPasswordHint: "оны сайтты ашқандардың бәрі көреді",

  showHint: "өшірсеңіз, филиал сайттан жоғалады",
  isDefault: "әдепкі филиал",
  isDefaultHint: "сайт оның атауын, логотипін және байланысын бірінші көрсетеді",
  isDefaultLockedHint: "ауыстыру үшін мұны басқа филиалда қосыңыз",
  defaultMark: "әдепкі",

  rules: {
    email: "мысалы, hello@milady.com",
    url: "сілтемені толық қойыңыз",
    serviceCharge: "1 мен {count} арасындағы бүтін сан",
    wifiName: "желі атауын көрсетіңіз",
    phone: "{number} телефон: {message}",
  },
  errors: {
    BUSINESS_NOT_FOUND: "филиал табылмады, ол жойылған болуы мүмкін",
    BUSINESS_DEFAULT_REQUIRED: "алдымен басқа филиалды әдепкі етіңіз",
    BUSINESS_DEFAULT_HIDDEN: "әдепкі филиалды жасыруға болмайды",
    BUSINESS_DEFAULT_DELETED: "әдепкі филиалды жоюға болмайды, алдымен басқасын әдепкі етіңіз",
  },
};

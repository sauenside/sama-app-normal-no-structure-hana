import type { SettingsDictionary } from "./ru.dictionary";

export const kk: SettingsDictionary = {
  saved: "баптаулар сақталды",

  tabs: {
    locales: "тілдер",
    orders: "тапсырыстар",
    reviews: "пікірлер",
    sections: "бөлімдер",
    animation: "анимация",
    time: "уақыт",
    panel: "панель",
    qr: "QR код",
    account: "аккаунт",
  },

  enabledLocales: "сайт тілдері",
  enabledLocalesHint: "сатып алушылар тек қосылған тілдерді көреді, олар біреуден көп болса, тіл ауыстырғыш шығады",
  defaultLocale: "әдепкі тіл",
  defaultLocaleHint: "сатып алушы басқасын таңдағанша сайт осы тілде ашылады, өз тілі таңдалмаса, бұл панель де осы тілде жұмыс істейді",
  defaultLocaleLocked: "әдепкі тіл, оны өшіруге болмайды",

  timeZone: "уақыт белдеуі",
  timeZoneHint: "сағаты көрсетілген өнімдер осы уақыт бойынша ашылады және жабылады",
  timeZoneNow: "{city}, қазір {time}",
  findCity: "қаланы табу",
  cities: {
    "Asia/Almaty": "алматы",
    "Asia/Bishkek": "бішкек",
    "Asia/Tashkent": "ташкент",
    "Asia/Dushanbe": "душанбе",
    "Asia/Ashgabat": "ашхабад",
    "Asia/Baku": "баку",
    "Asia/Tbilisi": "тбилиси",
    "Asia/Yerevan": "ереван",
    "Asia/Dubai": "дубай",
    "Europe/Istanbul": "стамбул",
    "Europe/Minsk": "минск",
    "Europe/Kyiv": "киев",
    "Europe/Moscow": "мәскеу",
    "Asia/Yekaterinburg": "екатеринбург",
    "Asia/Omsk": "омбы",
    "Asia/Novosibirsk": "новосібір",
    "Asia/Vladivostok": "владивосток",
  },

  acceptsOrders: "тапсырыс қабылдау",
  acceptsOrdersHint:
    "өшірілсе, мәзір мен себет жұмыс істейді, ал тапсырыс беру батырмасы сайтта болмайды",
  orderPhone: "тапсырыстарға арналған WhatsApp нөмірі",
  orderPhoneHint: "себеттегі тапсырыстар осында келеді, ал нөмір болмаса, сайтта тапсырыс беру батырмасы болмайды",
  currency: "валюта",
  currencyHint: "тек бағалардың белгісі өзгереді, бағалардың өзі сол күйінде қалады",

  showReviews: "пікірлерді сайтта көрсету",
  showReviewsHint: "сатып алушылар тек сіз мақұлдаған пікірлерді көреді, ал жаңасын әрқашан жаза алады",

  sectionsHint: "өшірілген бөлім сайт мәзірінен жоғалады, бірақ тікелей сілтемемен оның беттері ашылады",
  showPromotions: "акцияларды көрсету",
  showPromotionsHint: "өнімдердегі жеңілдіктер бәрібір сақталады",
  showPosts: "жаңалықтарды көрсету",
  showVacancies: "бос жұмыс орындарын көрсету",

  nameAnimation: "атау анимациясы",
  nameAnimationHint: "компания атауы сайттың жоғарғы жағында осылай қозғалады, мысалын көру үшін нұсқаны басыңыз",
  nameAnimations: {
    NONE: "анимациясыз",
    WAVE: "толқын",
    BOUNCE: "секіру",
    FLIP: "әріптер айналуы",
    TYPING: "теру",
    FOG: "тұман",
    BREATHING: "тыныс",
    HEARTBEAT: "жүрек соғысы",
    FLOATING: "қалқу",
    SWING: "тербелу",
    JELLY: "желе",
    SPIN: "айналу",
    SHINE: "жылтыр",
    GRADIENT: "құбылу",
    FLICKER: "жыпылықтау",
  },

  panelLocale: "панель тілі",
  panelLocaleHint: "бірден және тек осы браузерде өзгереді, сайт пен басқа әкімшілерге әсер етпейді",
  sameAsSite: "сайттағыдай",

  qr: {
    link: "сілтеме",
    linkHint: "кез келген бет жарайды: сайтыңыз, Instagram, 2ГИС, сілтеме толық болғанда код шығады",
    notDownloaded: "кодты жүктеп алу мүмкін болмады, қайталап көріңіз",
    download: "басып шығаруға жүктеп алу",
  },

  rules: {
    noLocales: "кемінде бір тілді қосыңыз",
    defaultLocaleDisabled: "әдепкі тіл қосулы болуы керек",
  },
  errors: {
    SETTINGS_DEFAULT_LOCALE_DISABLED: "әдепкі тілді өшіруге болмайды, алдымен басқасын таңдаңыз",
  },
};

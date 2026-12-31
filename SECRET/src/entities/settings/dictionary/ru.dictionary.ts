export const ru = {
  saved: "настройки сохранены",

  tabs: {
    locales: "языки",
    orders: "заказы",
    reviews: "отзывы",
    sections: "разделы",
    animation: "анимация",
    time: "время",
    panel: "панель",
    qr: "QR-код",
    account: "аккаунт",
  },

  enabledLocales: "языки сайта",
  enabledLocalesHint:
    "покупатели видят только включённые языки, переключатель языка появляется, когда их больше одного",
  defaultLocale: "язык по умолчанию",
  defaultLocaleHint: "на нём открывается сайт, пока покупатель не выбрал другой, и эта панель, если для неё не выбран свой",
  defaultLocaleLocked: "язык по умолчанию, его нельзя выключить",

  timeZone: "часовой пояс",
  timeZoneHint: "по этому времени открываются и закрываются продукты, у которых указаны часы",
  timeZoneNow: "{city}, сейчас {time}",
  findCity: "найти город",
  cities: {
    "Asia/Almaty": "алматы",
    "Asia/Bishkek": "бишкек",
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
    "Europe/Moscow": "москва",
    "Asia/Yekaterinburg": "екатеринбург",
    "Asia/Omsk": "омск",
    "Asia/Novosibirsk": "новосибирск",
    "Asia/Vladivostok": "владивосток",
  },

  acceptsOrders: "принимать заказы",
  acceptsOrdersHint:
    "если выключить, меню и корзина работают, а кнопки заказа на сайте не будет",
  orderPhone: "номер WhatsApp для заказов",
  orderPhoneHint: "сюда приходят заказы из корзины, а без номера на сайте не будет кнопки заказа",
  currency: "валюта",
  currencyHint: "меняется только знак у цен, сами цены остаются прежними",

  showReviews: "показывать отзывы на сайте",
  showReviewsHint: "покупатели видят только одобренные вами, а написать новый отзыв могут всегда",

  sectionsHint: "выключенный раздел исчезнет из меню сайта, но по прямой ссылке его страницы откроются",
  showPromotions: "показывать акции",
  showPromotionsHint: "скидки у продуктов останутся в любом случае",
  showPosts: "показывать новости",
  showVacancies: "показывать вакансии",

  nameAnimation: "анимация названия",
  nameAnimationHint: "так двигается название компании в шапке сайта, нажмите на вариант, чтобы увидеть его в примере",
  nameAnimations: {
    NONE: "без анимации",
    WAVE: "волна",
    BOUNCE: "прыжок",
    FLIP: "переворот букв",
    TYPING: "печать",
    FOG: "туман",
    BREATHING: "дыхание",
    HEARTBEAT: "сердцебиение",
    FLOATING: "парение",
    SWING: "качание",
    JELLY: "желе",
    SPIN: "вращение",
    SHINE: "блик",
    GRADIENT: "перелив",
    FLICKER: "мерцание",
  },

  panelLocale: "язык панели",
  panelLocaleHint: "меняется сразу и только в этом браузере, сайт и другие администраторы этого не заметят",
  sameAsSite: "как на сайте",

  qr: {
    link: "ссылка",
    linkHint: "подойдёт любая страница: ваш сайт, Instagram, 2ГИС, код появится, когда ссылка будет полной",
    notDownloaded: "не удалось скачать код, попробуйте ещё раз",
    download: "скачать для печати",
  },

  rules: {
    noLocales: "включите хотя бы один язык",
    defaultLocaleDisabled: "язык по умолчанию должен быть включён",
  },
  errors: {
    SETTINGS_DEFAULT_LOCALE_DISABLED: "язык по умолчанию нельзя выключить, сначала выберите другой",
  },
};

export type SettingsDictionary = typeof ru;

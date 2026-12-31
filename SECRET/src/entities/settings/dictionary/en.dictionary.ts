import type { SettingsDictionary } from "./ru.dictionary";

export const en: SettingsDictionary = {
  saved: "settings saved",

  tabs: {
    locales: "languages",
    orders: "orders",
    reviews: "reviews",
    sections: "sections",
    animation: "animation",
    time: "time",
    panel: "panel",
    qr: "QR code",
    account: "account",
  },

  enabledLocales: "site languages",
  enabledLocalesHint: "customers see only enabled languages, the language switch appears when there is more than one",
  defaultLocale: "default language",
  defaultLocaleHint: "the site opens in it until the customer chooses another one, and so does this panel unless it has its own language",
  defaultLocaleLocked: "default language, it cannot be turned off",

  timeZone: "time zone",
  timeZoneHint: "products with set hours open and close by this time",
  timeZoneNow: "{city}, now {time}",
  findCity: "find a city",
  cities: {
    "Asia/Almaty": "almaty",
    "Asia/Bishkek": "bishkek",
    "Asia/Tashkent": "tashkent",
    "Asia/Dushanbe": "dushanbe",
    "Asia/Ashgabat": "ashgabat",
    "Asia/Baku": "baku",
    "Asia/Tbilisi": "tbilisi",
    "Asia/Yerevan": "yerevan",
    "Asia/Dubai": "dubai",
    "Europe/Istanbul": "istanbul",
    "Europe/Minsk": "minsk",
    "Europe/Kyiv": "kyiv",
    "Europe/Moscow": "moscow",
    "Asia/Yekaterinburg": "yekaterinburg",
    "Asia/Omsk": "omsk",
    "Asia/Novosibirsk": "novosibirsk",
    "Asia/Vladivostok": "vladivostok",
  },

  acceptsOrders: "accept orders",
  acceptsOrdersHint:
    "if off, the menu and the cart still work, but there is no order button on the site",
  orderPhone: "WhatsApp number for orders",
  orderPhoneHint: "orders from the cart arrive here, and without a number the site has no order button",
  currency: "currency",
  currencyHint: "only the sign next to prices changes, the prices themselves stay the same",

  showReviews: "show reviews on the site",
  showReviewsHint: "customers see only the ones you approved, and can always write a new one",

  sectionsHint: "a section that is off disappears from the site menu, but its pages still open by direct link",
  showPromotions: "show promotions",
  showPromotionsHint: "product discounts stay either way",
  showPosts: "show news",
  showVacancies: "show vacancies",

  nameAnimation: "name animation",
  nameAnimationHint: "this is how the company name moves at the top of the site, press an option to see it in the preview",
  nameAnimations: {
    NONE: "no animation",
    WAVE: "wave",
    BOUNCE: "bounce",
    FLIP: "letter flip",
    TYPING: "typing",
    FOG: "fog",
    BREATHING: "breathing",
    HEARTBEAT: "heartbeat",
    FLOATING: "floating",
    SWING: "swing",
    JELLY: "jelly",
    SPIN: "spin",
    SHINE: "shine",
    GRADIENT: "gradient",
    FLICKER: "flicker",
  },

  panelLocale: "panel language",
  panelLocaleHint: "changes at once and only in this browser, the site and other administrators are not affected",
  sameAsSite: "same as the site",

  qr: {
    link: "link",
    linkHint: "any page will do: your site, Instagram, 2GIS, the code appears once the link is complete",
    notDownloaded: "could not download the code, try again",
    download: "download for printing",
  },

  rules: {
    noLocales: "turn on at least one language",
    defaultLocaleDisabled: "the default language must be turned on",
  },
  errors: {
    SETTINGS_DEFAULT_LOCALE_DISABLED: "the default language cannot be turned off, choose another one first",
  },
};

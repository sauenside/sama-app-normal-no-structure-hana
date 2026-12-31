import type { BusinessDictionary } from "./ru.dictionary";

export const en: BusinessDictionary = {
  nouns: {
    nominative: { one: "branch", other: "branches" },
    accusative: { one: "branch", other: "branches" },
  },
  empty: {
    title: "no branches yet",
    text: "create the first one, it becomes the default branch",
  },
  create: "create branch",
  created: "branch {name} created",
  deleteRule: "the default branch cannot be deleted",

  tabs: {
    links: "social media",
    schedule: "opening hours",
    service: "service",
  },
  weekdays: {
    MONDAY: "monday",
    TUESDAY: "tuesday",
    WEDNESDAY: "wednesday",
    THURSDAY: "thursday",
    FRIDAY: "friday",
    SATURDAY: "saturday",
    SUNDAY: "sunday",
  },

  namePlaceholder: "for example, Milady on Abay",
  descriptionPlaceholder: "a few words about you, customers see them on the site",

  logo: "logo",
  logoHint: "square, from 512 px",
  removeLogo: "remove logo",
  cover: "cover",
  coverHint: "horizontal, from 1200 px",
  removeCover: "remove cover",

  phones: "phones",
  phonesHint: "the first number is the main one, use the arrows to change the order",
  addPhone: "add phone",
  email: "email",
  address: "address",
  noAddress: "no address",
  addressPlaceholder: "for example, Almaty, Abay Avenue 10",
  mapUrl: "map link",
  mapUrlHint: "2GIS, Google or Yandex Maps",
  siteUrl: "branch site",
  siteUrlHint: "each branch has its own site and catalog, customers land here when they choose this branch",

  scheduleHint: "a day without time is a day off, the same start and end mean open around the clock",
  dayOff: "day off",
  allDay: "around the clock",
  untilNextDay: "until the next day",
  copyMonday: "all days as monday",

  serviceCharge: "service charge",
  serviceChargeLabel: "service charge, %",
  serviceChargeHint: "prices stay the same, but customers can add the charge to the total in the cart",
  showServiceCharge: "show the service charge on the site",
  showServiceChargeHint: "if off, the percentage is kept here, but customers do not see it",
  serviceChargePlaceholder: "for example, 10",
  wifiName: "Wi-Fi name",
  wifiNameHint: "use the guest network only",
  wifiPassword: "Wi-Fi password",
  wifiPasswordHint: "everyone who opens the site will see it",

  showHint: "if turned off, the branch disappears from the site",
  isDefault: "default branch",
  isDefaultHint: "the site shows its name, logo and contacts first",
  isDefaultLockedHint: "to change it, turn this on for another branch",
  defaultMark: "default",

  rules: {
    email: "for example, hello@milady.com",
    url: "paste the full link",
    serviceCharge: "a whole number from 1 to {count}",
    wifiName: "enter the network name",
    phone: "phone {number}: {message}",
  },
  errors: {
    BUSINESS_NOT_FOUND: "branch not found, it may have been deleted",
    BUSINESS_DEFAULT_REQUIRED: "make another branch the default first",
    BUSINESS_DEFAULT_HIDDEN: "the default branch cannot be hidden",
    BUSINESS_DEFAULT_DELETED: "the default branch cannot be deleted, make another one the default first",
  },
};

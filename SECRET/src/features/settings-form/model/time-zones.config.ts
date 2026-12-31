import type { settingsDictionary } from "@/entities/settings";

type TimeZone = keyof (typeof settingsDictionary)["ru"]["cities"];

// Пояса, которые предлагает форма; названия городов в словаре
export const TIME_ZONES: readonly TimeZone[] = [
  "Asia/Almaty",
  "Asia/Bishkek",
  "Asia/Tashkent",
  "Asia/Dushanbe",
  "Asia/Ashgabat",
  "Asia/Baku",
  "Asia/Tbilisi",
  "Asia/Yerevan",
  "Asia/Dubai",
  "Europe/Istanbul",
  "Europe/Minsk",
  "Europe/Kyiv",
  "Europe/Moscow",
  "Asia/Yekaterinburg",
  "Asia/Omsk",
  "Asia/Novosibirsk",
  "Asia/Vladivostok",
];

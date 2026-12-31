import type { PictureRef, ToPictureView } from "@/modules/picture";
import type { Business } from "@/shared/database";
import { pickLocalized, pickLocalizedOrAny, type Locale } from "@/shared/i18n";
import { linksSchema } from "./business.links";
import { isOpenNow, scheduleSchema, toClientSchedule } from "./business.schedule";

type BusinessRow = Business & { logo: PictureRef | null; cover: PictureRef | null };

type ClientContext = {
  locale: Locale;
  timeZone: string;
  now: Date;
  toPicture: ToPictureView;
};

export const toSecretBusiness = ({ logo, cover, ...business }: BusinessRow, toPicture: ToPictureView) => ({
  ...business,
  logo: toPicture(logo),
  cover: toPicture(cover),
});

export const toClientBusiness = (business: BusinessRow, { locale, timeZone, now, toPicture }: ClientContext) => {
  const schedule = scheduleSchema.parse(business.schedule);

  return {
    id: business.id,
    // Название на выключенном раньше языке могло остаться пустым
    name: pickLocalizedOrAny(business, "name", locale),
    description: pickLocalized(business, "description", locale),
    isDefault: business.isDefault,
    logo: toPicture(business.logo),
    cover: toPicture(business.cover),
    phones: business.phones,
    email: business.email,
    links: linksSchema.parse(business.links),
    // Непереведённый адрес полезнее пустого
    address: pickLocalizedOrAny(business, "address", locale) || null,
    mapUrl: business.mapUrl,
    siteUrl: business.siteUrl,
    schedule: toClientSchedule(schedule),
    // null — график не указан
    isOpen: isOpenNow(schedule, now, timeZone),
    serviceCharge: business.showServiceCharge ? business.serviceCharge : null,
    wifi: business.wifiName === null ? null : { name: business.wifiName, password: business.wifiPassword },
  };
};

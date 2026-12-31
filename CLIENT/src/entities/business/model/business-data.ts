import { formatText } from "@/shared/lib/formatters";
import { toFullNumber } from "@/shared/lib/phone";
import type { Business } from "./business.schema";

// Так поисковики обозначают круглосуточную работу
const WHOLE_DAY = { opens: "00:00", closes: "23:59" };

// «MONDAY» → «https://schema.org/Monday»
const toDayUrl = (weekday: string) => `https://schema.org/${weekday[0]}${weekday.slice(1).toLowerCase()}`;

// Филиал для карточки в Google: адрес, телефон и часы работы. Чего нет, то в JSON не попадает
export const toBusinessData = (business: Business) => ({
  "@type": "LocalBusiness",
  name: formatText(business.name),
  description: business.description ?? undefined,
  url: business.siteUrl ?? undefined,
  logo: business.logo?.urls.full,
  image: (business.cover ?? business.logo)?.urls.full,
  address: business.address ?? undefined,
  hasMap: business.mapUrl ?? undefined,
  telephone: business.phones.map((phone) => `+${toFullNumber(phone)}`),
  email: business.email ?? undefined,
  sameAs: business.links.map(({ url }) => url),
  openingHoursSpecification: business.schedule.map(({ weekday, from, until }) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: toDayUrl(weekday),
    ...(from === until ? WHOLE_DAY : { opens: from, closes: until }),
  })),
});

import { ConciergeBell, KeyRound, Mail, MapPin, Phone, Wifi } from "lucide-react";
import type { Dictionary } from "@/shared/config/dictionary";
import { formatText } from "@/shared/lib/formatters";
import { toCallUrl } from "@/shared/lib/phone";
import type { InfoRow } from "@/shared/ui/primitives/info-rows";
import { toMapUrl } from "./business-links";
import type { Business } from "./business.schema";

export const addressRows = (business: Business, dictionary: Dictionary): InfoRow[] =>
  business.address
    ? [
        {
          id: "address",
          icon: MapPin,
          name: dictionary.address,
          value: business.address,
          href: toMapUrl(business) ?? undefined,
        },
      ]
    : [];

// Телефоны, почта и обслуживание, соцсети стоят кнопками рядом. Чего админ не указал, того нет
export const contactRows = ({ phones, email, serviceCharge }: Business, dictionary: Dictionary): InfoRow[] => [
  ...phones.map((phone) => ({ id: phone, icon: Phone, name: dictionary.phone, value: phone, href: toCallUrl(phone) })),
  ...(email ? [{ id: "email", icon: Mail, name: dictionary.email, value: email, href: `mailto:${email}` }] : []),
  ...(serviceCharge !== null
    ? [
        {
          id: "service",
          icon: ConciergeBell,
          name: dictionary.service,
          value: `${serviceCharge} ${dictionary.units.PERCENT}`,
        },
      ]
    : []),
];

export const wifiRows = ({ name, password }: NonNullable<Business["wifi"]>, dictionary: Dictionary): InfoRow[] => [
  { id: "name", icon: Wifi, name: dictionary.wifiName, value: name },
  {
    id: "password",
    icon: KeyRound,
    name: dictionary.wifiPassword,
    value: password ?? formatText(dictionary.wifiOpen),
  },
];

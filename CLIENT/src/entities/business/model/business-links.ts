import { Globe, Mail, MapPin, Phone } from "lucide-react";
import type { Dictionary } from "@/shared/config/dictionary";
import { toCallUrl } from "@/shared/lib/phone";
import type { ActionLink } from "@/shared/ui/controls/action-links";
import {
  FacebookLogo,
  InstagramLogo,
  TelegramLogo,
  TiktokLogo,
  WhatsappLogo,
  YoutubeLogo,
} from "@/shared/ui/icons";
import type { Business } from "./business.schema";

const LINK: Record<Business["links"][number]["type"], Pick<ActionLink, "name" | "icon">> = {
  INSTAGRAM: { name: "Instagram", icon: InstagramLogo },
  TELEGRAM: { name: "Telegram", icon: TelegramLogo },
  WHATSAPP: { name: "WhatsApp", icon: WhatsappLogo },
  TIKTOK: { name: "TikTok", icon: TiktokLogo },
  YOUTUBE: { name: "YouTube", icon: YoutubeLogo },
  FACEBOOK: { name: "Facebook", icon: FacebookLogo },
};

// Админ не дал ссылку на карту — ищем на ней адрес
export const toMapUrl = ({ address, mapUrl }: Business) =>
  mapUrl ?? (address && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`);

// Что можно сделать одним нажатием: позвонить, написать, проложить маршрут
export const businessLinks = (business: Business, dictionary: Dictionary): ActionLink[] => {
  const { phones, email, links, siteUrl, isDefault } = business;
  const phone = phones.at(0);
  const mapUrl = toMapUrl(business);

  return [
    ...(phone ? [{ id: "phone", name: dictionary.call, icon: Phone, href: toCallUrl(phone) }] : []),
    ...(mapUrl ? [{ id: "map", name: dictionary.route, icon: MapPin, href: mapUrl }] : []),
    ...links.map(({ type, url }) => ({ id: type, ...LINK[type], href: url })),
    ...(email ? [{ id: "email", name: dictionary.email, icon: Mail, href: `mailto:${email}` }] : []),
    // Покупатель уже на сайте этого филиала
    ...(siteUrl && !isDefault ? [{ id: "site", name: dictionary.site, icon: Globe, href: siteUrl }] : []),
  ];
};

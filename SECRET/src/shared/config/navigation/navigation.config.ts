import {
  BadgeCheck,
  Briefcase,
  FolderTree,
  ListPlus,
  Newspaper,
  Package,
  Percent,
  Puzzle,
  Settings,
  Star,
  Store,
  Tags,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import type { CommonDictionary } from "@/shared/config/dictionary";
import { ROUTES } from "@/shared/config/routes";

type NavigationItem = {
  // Название страницы берётся из словаря по этому ключу
  key: keyof CommonDictionary["pages"];
  href: string;
  icon: LucideIcon;
};

type NavigationSection = {
  key: keyof CommonDictionary["sections"];
  items: NavigationItem[];
};

export const NAVIGATION: NavigationSection[] = [
  {
    key: "catalog",
    items: [
      {
        key: "menu",
        href: ROUTES.menu,
        icon: UtensilsCrossed,
      },
      {
        key: "categories",
        href: ROUTES.categories,
        icon: FolderTree,
      },
      {
        key: "products",
        href: ROUTES.products,
        icon: Package,
      },
    ],
  },
  {
    key: "configuration",
    items: [
      {
        key: "attributes",
        href: ROUTES.attributes,
        icon: Tags,
      },
      {
        key: "modifiers",
        href: ROUTES.modifiers,
        icon: ListPlus,
      },
      {
        key: "components",
        href: ROUTES.components,
        icon: Puzzle,
      },
    ],
  },
  {
    key: "marketing",
    items: [
      {
        key: "labels",
        href: ROUTES.labels,
        icon: BadgeCheck,
      },
      {
        key: "promotions",
        href: ROUTES.promotions,
        icon: Percent,
      },
      {
        key: "posts",
        href: ROUTES.posts,
        icon: Newspaper,
      },
    ],
  },
  {
    key: "business",
    items: [
      {
        key: "businesses",
        href: ROUTES.businesses,
        icon: Store,
      },
      {
        key: "vacancies",
        href: ROUTES.vacancies,
        icon: Briefcase,
      },
      {
        key: "reviews",
        href: ROUTES.reviews,
        icon: Star,
      },
    ],
  },
  {
    key: "system",
    items: [
      {
        key: "settings",
        href: ROUTES.settings,
        icon: Settings,
      },
    ],
  },
];

export const findActive = (pathname: string) => {
  for (const section of NAVIGATION) {
    const item = section.items.find(
      ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
    );
    if (item) return { section, item };
  }
  return null;
};

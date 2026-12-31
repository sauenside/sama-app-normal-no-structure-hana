import { Briefcase, Newspaper, Percent, Search, ShoppingBag, Star, Store, UtensilsCrossed } from "lucide-react";

// Раздел называется так же, как его адрес в ROUTES и текст в словаре
export const SECTIONS = [
  { name: "menu", icon: UtensilsCrossed },
  { name: "search", icon: Search },
  { name: "promotions", icon: Percent },
  { name: "about", icon: Store },
  { name: "posts", icon: Newspaper },
  { name: "vacancies", icon: Briefcase },
  { name: "reviews", icon: Star },
  { name: "cart", icon: ShoppingBag },
] as const;

export type SectionName = (typeof SECTIONS)[number]["name"];

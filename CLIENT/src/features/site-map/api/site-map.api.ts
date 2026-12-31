import type { MetadataRoute } from "next";
import { getDefaultBusiness, getSiteOrigin } from "@/entities/business";
import { getPosts } from "@/entities/post";
import { getProducts } from "@/entities/product";
import { getPromotions } from "@/entities/promotion";
import { getSettings } from "@/entities/settings";
import { getVacancies } from "@/entities/vacancy";
import { ROUTES } from "@/shared/config/routes";
import { toLocaleUrls } from "@/shared/lib/locale-path";

// Раздел и его страницы, пустой или скрытый раздел в поиске не нужен
const toSection = (path: string, items: { slug: string }[], toItemPath: (slug: string) => string) =>
  items.length > 0 ? [path, ...items.map(({ slug }) => toItemPath(slug))] : [];

// Все страницы для поисковиков на каждом включённом языке
export const getSiteMap = async (): Promise<MetadataRoute.Sitemap> => {
  const { enabledLocales, defaultLocale, showPromotions, showPosts, showVacancies } = await getSettings();
  const origin = getSiteOrigin(await getDefaultBusiness(defaultLocale));
  if (!origin) return [];

  // Адреса у записи одинаковые на всех языках
  const [products, promotions, posts, vacancies] = await Promise.all([
    getProducts(defaultLocale),
    showPromotions ? getPromotions(defaultLocale) : [],
    showPosts ? getPosts(defaultLocale) : [],
    showVacancies ? getVacancies(defaultLocale) : [],
  ]);

  const paths = [
    ROUTES.menu,
    ...products.map(({ slug }) => ROUTES.product(slug)),
    ...toSection(ROUTES.promotions, promotions, ROUTES.promotion),
    ...toSection(ROUTES.posts, posts, ROUTES.post),
    ...toSection(ROUTES.vacancies, vacancies, ROUTES.vacancy),
    ROUTES.about,
    ROUTES.reviews,
  ];

  return paths.flatMap((path) => {
    const languages = toLocaleUrls(path, origin, enabledLocales, defaultLocale);
    return enabledLocales.map((locale) => ({ url: languages[locale], alternates: { languages } }));
  });
};

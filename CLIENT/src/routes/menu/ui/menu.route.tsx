import { getCategories } from "@/entities/category";
import { getProducts } from "@/entities/product";
import { getPageMetadata } from "@/features/page-metadata";
import { ROUTES } from "@/shared/config/routes";
import { getLocale } from "@/shared/i18n";
import { MenuBoard } from "@/widgets/menu-board";

export const generateMenuMetadata = () => getPageMetadata({ path: ROUTES.menu });

// Главная страница сайта
export const MenuRoute = async () => {
  const locale = await getLocale();
  const [categories, products] = await Promise.all([getCategories(locale), getProducts(locale)]);

  return <MenuBoard categories={categories} products={products} />;
};

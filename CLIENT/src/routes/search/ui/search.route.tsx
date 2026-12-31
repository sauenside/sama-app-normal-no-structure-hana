import { getProducts, getSuggestedProducts } from "@/entities/product";
import { getPageMetadata } from "@/features/page-metadata";
import { ROUTES } from "@/shared/config/routes";
import { getDictionary, getLocale } from "@/shared/i18n";
import { Page, PageHeader } from "@/shared/ui/templates/page";
import { SearchBoard } from "@/widgets/menu-board";

const SUGGESTIONS_COUNT = 10;

export const generateSearchMetadata = async () =>
  getPageMetadata({ path: ROUTES.search, title: (await getDictionary()).search, isIndexed: false });

export const SearchRoute = async () => {
  const locale = await getLocale();
  const [dictionary, products, suggestions] = await Promise.all([
    getDictionary(),
    getProducts(locale),
    getSuggestedProducts(locale, SUGGESTIONS_COUNT),
  ]);

  return (
    <Page>
      <PageHeader title={dictionary.search} />
      <SearchBoard products={products} suggestions={suggestions} />
    </Page>
  );
};

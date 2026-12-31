import { notFound } from "next/navigation";
import { getPromotionProducts, ProductCards } from "@/entities/product";
import { getPromotion, getPromotions, PromotionCard } from "@/entities/promotion";
import { getPageContext } from "@/entities/settings/server";
import { ProductAction } from "@/features/add-to-cart";
import { getPageMetadata } from "@/features/page-metadata";
import { ROUTES } from "@/shared/config/routes";
import { getLocale } from "@/shared/i18n";
import { Prose } from "@/shared/ui/primitives/prose";
import { Page, PageHeader, PageSection } from "@/shared/ui/templates/page";

type PromotionRouteProps = { params: Promise<{ slug: string }> };

const loadPromotion = async (params: PromotionRouteProps["params"]) => {
  const promotion = await getPromotion(decodeURIComponent((await params).slug), await getLocale());
  return promotion ?? notFound();
};

export const generatePromotionMetadata = async ({ params }: PromotionRouteProps) => {
  const { slug, name, description, picture } = await loadPromotion(params);
  return getPageMetadata({ path: ROUTES.promotion(slug), title: name, description, picture });
};

export const PromotionRoute = async ({ params }: PromotionRouteProps) => {
  const [promotion, { locale, dictionary, currency, timeZone }] = await Promise.all([
    loadPromotion(params),
    getPageContext(),
  ]);
  const [products, promotions] = await Promise.all([
    getPromotionProducts(promotion.id, locale),
    getPromotions(locale),
  ]);

  return (
    <Page>
      <PageHeader title={dictionary.promotions} />
      <PromotionCard
        promotion={promotion}
        // Тот же цвет, что и в списке акций
        tone={Math.max(
          promotions.findIndex(({ id }) => id === promotion.id),
          0,
        )}
        isMain
        dictionary={dictionary}
        locale={locale}
        currency={currency}
        timeZone={timeZone}
      />
      {promotion.description && <Prose>{promotion.description}</Prose>}
      {products.length > 0 && (
        <PageSection title={dictionary.promotionProducts}>
          <ProductCards products={products} isVertical Action={ProductAction} />
        </PageSection>
      )}
    </Page>
  );
};

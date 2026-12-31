import { getPromotions, PromotionCard, toPromotionGroups } from "@/entities/promotion";
import { getPageContext } from "@/entities/settings/server";
import { getPageMetadata } from "@/features/page-metadata";
import { ROUTES } from "@/shared/config/routes";
import { getDictionary } from "@/shared/i18n";
import { HoverLink } from "@/shared/ui/primitives/hover-link";
import { EmptyPage } from "@/shared/ui/templates/empty-page";
import { Page, PageHeader, PageSection } from "@/shared/ui/templates/page";

export const generatePromotionsMetadata = async () =>
  getPageMetadata({ path: ROUTES.promotions, title: (await getDictionary()).promotions });

export const PromotionsRoute = async () => {
  const { locale, dictionary, currency, timeZone, toPath } = await getPageContext();
  const promotions = await getPromotions(locale);

  return (
    <Page>
      <PageHeader title={dictionary.promotions} />
      {promotions.length === 0 && <EmptyPage title={dictionary.promotionsEmpty} />}
      {toPromotionGroups(promotions).map(({ type, items }) => (
        <PageSection key={type} title={dictionary.promotionTypes[type]}>
          <div className="promotion-cards">
            {items.map(({ promotion, tone }) => (
              <HoverLink key={promotion.id} href={toPath(ROUTES.promotion(promotion.slug))}>
                <PromotionCard
                  promotion={promotion}
                  tone={tone}
                  dictionary={dictionary}
                  locale={locale}
                  currency={currency}
                  timeZone={timeZone}
                />
              </HoverLink>
            ))}
          </div>
        </PageSection>
      ))}
    </Page>
  );
};

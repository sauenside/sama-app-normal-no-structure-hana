import { REVIEW_TYPES } from "@/entities/review";
import { getPageMetadata } from "@/features/page-metadata";
import { ReviewForm } from "@/features/review-form";
import { env } from "@/shared/config/env";
import { ROUTES } from "@/shared/config/routes";
import { getDictionary } from "@/shared/i18n";
import { Page, PageHeader } from "@/shared/ui/templates/page";

type ReviewNewRouteProps = { searchParams: Promise<{ type?: string | string[] }> };

export const generateReviewNewMetadata = async () =>
  getPageMetadata({ path: ROUTES.reviewNew(), title: (await getDictionary()).newReview, isIndexed: false });

export const ReviewNewRoute = async ({ searchParams }: ReviewNewRouteProps) => {
  const [{ type }, dictionary] = await Promise.all([searchParams, getDictionary()]);

  return (
    <Page>
      <PageHeader title={dictionary.newReview} />
      <ReviewForm
        initialType={REVIEW_TYPES.find((value) => value === type) ?? "REVIEW"}
        privacyUrl={env.privacyUrl}
      />
    </Page>
  );
};

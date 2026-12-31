import { getReviews, ReviewCard } from "@/entities/review";
import { getPageContext } from "@/entities/settings/server";
import { getPageMetadata } from "@/features/page-metadata";
import { ReviewInvites } from "@/features/review-form";
import { ROUTES } from "@/shared/config/routes";
import { getDictionary } from "@/shared/i18n";
import { formatDate } from "@/shared/lib/formatters";
import { MessagePage } from "@/shared/ui/templates/message-page";
import { Page, PageHeader } from "@/shared/ui/templates/page";

export const generateReviewsMetadata = async () =>
  getPageMetadata({ path: ROUTES.reviews, title: (await getDictionary()).reviews });

export const ReviewsRoute = async () => {
  const [{ items }, { locale, dictionary, timeZone, showReviews, toPath }] = await Promise.all([
    getReviews(),
    getPageContext(),
  ]);

  return (
    <Page>
      <PageHeader title={dictionary.reviews} hint={dictionary.reviewPromise} />
      <ReviewInvites dictionary={dictionary} toPath={toPath} />
      {showReviews && items.length === 0 && <MessagePage title={dictionary.reviewsEmpty} />}
      <div className="panels">
        {items.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            date={formatDate(review.createdAt, locale, timeZone)}
            dictionary={dictionary}
          />
        ))}
      </div>
    </Page>
  );
};

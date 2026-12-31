import { CheckCheck, Eye, EyeOff } from "lucide-react";
import {
  reviewDictionary,
  useBulkDeleteReviews,
  useBulkUpdateReviews,
  type ReviewStatusPatch,
} from "@/entities/review";
import { useDictionary } from "@/shared/i18n";
import { createResourceActionsMenu, type BulkAction } from "@/shared/ui/resource-kit";
import { useReviewSelection, type SelectedReview } from "../model/selection.store";

const isReview = ({ type }: SelectedReview) => type === "REVIEW";

const useReviewActions = (): BulkAction<SelectedReview, ReviewStatusPatch>[] => {
  const { actions, statuses } = useDictionary(reviewDictionary);
  const guard = { isAllowed: isReview, hint: actions.reviewsOnly };

  return [
    {
      label: actions.publish,
      doneLabel: statuses.PUBLISHED,
      icon: Eye,
      patch: { status: "PUBLISHED" },
      guard,
    },
    {
      label: actions.hide,
      doneLabel: statuses.HIDDEN,
      icon: EyeOff,
      patch: { status: "HIDDEN" },
      guard,
    },
    {
      label: actions.resolve,
      doneLabel: statuses.RESOLVED,
      icon: CheckCheck,
      patch: { status: "RESOLVED" },
      guard: { isAllowed: (item) => !isReview(item), hint: actions.exceptReviews },
    },
  ];
};

export const ReviewActionsMenu = createResourceActionsMenu<SelectedReview, object, ReviewStatusPatch>({
  useSelection: useReviewSelection,
  useBulkUpdate: useBulkUpdateReviews,
  useBulkDelete: useBulkDeleteReviews,
  useBulkActions: useReviewActions,
  getLabel: ({ authorName }) => authorName,
  dictionary: reviewDictionary,
});

import { ReviewStatus, ReviewType } from "@/shared/database";

// На сайт попадает только отзыв, поэтому показать предложение или жалобу нельзя
const PRIVATE_STATUSES: ReviewStatus[] = [ReviewStatus.NEW, ReviewStatus.RESOLVED];

const TYPE_STATUSES: Record<ReviewType, ReviewStatus[]> = {
  [ReviewType.REVIEW]: [ReviewStatus.NEW, ReviewStatus.PUBLISHED, ReviewStatus.HIDDEN],
  [ReviewType.SUGGESTION]: PRIVATE_STATUSES,
  [ReviewType.COMPLAINT]: PRIVATE_STATUSES,
};

export const isStatusAllowed = (type: ReviewType, status: ReviewStatus) => TYPE_STATUSES[type].includes(status);

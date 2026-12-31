import type { ReviewDictionary } from "./ru.dictionary";

export const en: ReviewDictionary = {
  nouns: {
    nominative: { one: "entry", other: "entries" },
    accusative: { one: "entry", other: "entries" },
  },
  starNouns: { one: "star", other: "stars" },
  total: "total",
  averageRating: "average rating",
  empty: {
    title: "no reviews yet",
    text: "they appear here when customers write on the site",
  },
  searchPlaceholder: "search by name, text and contact",

  types: {
    REVIEW: "review",
    SUGGESTION: "suggestion",
    COMPLAINT: "complaint",
  },
  statuses: {
    NEW: "new",
    PUBLISHED: "shown",
    HIDDEN: "hidden",
    RESOLVED: "resolved",
  },
  sort: {
    createdAt: "review date",
    rating: "rating",
  },
  filter: {
    type: "type",
    rating: "rating",
    anyRating: "any",
  },
  actions: {
    publish: "show on the site",
    hide: "hide from the site",
    resolve: "mark as resolved",
    reviewsOnly: "reviews only",
    exceptReviews: "except reviews",
  },

  reviewColumn: "review",
  ratingOnly: "the customer left only a rating",
  contact: "contact",
  contactHint: "it is not visible on the site",
  contactReplyHint: "this is the only way to reply",
  noContact: "the customer left no contact, there is no way to reply",
  onSite: "on the site",
  onSiteHint: "only shown reviews are visible",
  onSiteOffHint: "reviews are now hidden on the site, turn them on in the settings, the «Reviews» tab",
  privateHint: "it does not go to the site, only you see it",
  reply: "reply",
  replyHint: "optional, it is shown under the review",
  replyPlaceholder: "thank you for sharing",
  saved: "changes saved",

  errors: {
    REVIEW_NOT_FOUND: "entry not found, it may have been deleted",
    REVIEW_STATUS_NOT_ALLOWED: "only a review can be shown on the site",
  },
};

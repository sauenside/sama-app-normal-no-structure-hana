import {
  REVIEW_TYPE_STATUSES,
  reviewDictionary,
  type Review,
} from "@/entities/review";
import { useSettings } from "@/entities/settings";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import { Segmented } from "@/shared/ui/controls/segmented";
import { Textarea } from "@/shared/ui/controls/textarea";
import { Field } from "@/shared/ui/form/field";
import { Hint } from "@/shared/ui/primitives/hint";
import type { ReviewForm } from "../../model/use-review-form";
import "./main-tab.css";

type MainTabProps = {
  form: ReviewForm;
  review: Review;
};

// Что написал покупатель и что с этим делать. На сайт попадает и получает ответ только отзыв
export const MainTab = ({ form, review: { type, content, contact } }: MainTabProps) => {
  const dictionary = useDictionary(reviewDictionary);
  const common = useDictionary(commonDictionary);
  const { data: settings } = useSettings();
  const isReview = type === "REVIEW";
  const onSiteHint = settings?.showReviews === false ? dictionary.onSiteOffHint : dictionary.onSiteHint;
  const statusOptions = REVIEW_TYPE_STATUSES[type].map((value) => ({ value, label: dictionary.statuses[value] }));

  return (
    <>
      <Field label={dictionary.types[type]}>
        {content ? <div className="plain-text">{content}</div> : <Hint>{dictionary.ratingOnly}</Hint>}
      </Field>

      {contact && (
        <Field label={dictionary.contact} hint={isReview ? dictionary.contactHint : dictionary.contactReplyHint}>
          <div className="plain-text">{contact}</div>
        </Field>
      )}

      {!contact && !isReview && (
        <Field label={dictionary.contact}>
          <Hint>{dictionary.noContact}</Hint>
        </Field>
      )}

      <form.Field name="status">
        {(field) => (
          <Field
            label={isReview ? dictionary.onSite : common.fields.status}
            hint={isReview ? onSiteHint : dictionary.privateHint}
          >
            <Segmented
              options={statusOptions}
              value={field.state.value}
              onChange={(value) => field.handleChange(value)}
            />
          </Field>
        )}
      </form.Field>

      {isReview && (
        <form.Field name="reply">
          {(field) => (
            <Field label={dictionary.reply} htmlFor="review-reply" hint={dictionary.replyHint}>
              <Textarea
                id="review-reply"
                rows={6}
                value={field.state.value}
                placeholder={dictionary.replyPlaceholder}
                invalid={field.state.meta.errors.length > 0}
                onChange={(event) => field.handleChange(event.target.value)}
              />
            </Field>
          )}
        </form.Field>
      )}
    </>
  );
};

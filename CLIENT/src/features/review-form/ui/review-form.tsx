"use client";

import { REVIEW_TYPES, type ReviewType } from "@/entities/review";
import { ROUTES } from "@/shared/config/routes";
import { formatText } from "@/shared/lib/formatters";
import { useMissingCheck } from "@/shared/lib/hooks";
import { useLocale } from "@/shared/providers";
import { Option } from "@/shared/ui/controls/option";
import { Picker } from "@/shared/ui/controls/picker";
import { PrimaryButton } from "@/shared/ui/controls/primary-button";
import { TextField } from "@/shared/ui/controls/text-field";
import { MessagePage } from "@/shared/ui/templates/message-page";
import { useReviewForm } from "../model/use-review-form";
import { ConsentField } from "./consent-field";
import { RatingField } from "./rating-field";
import "./review-form.css";

type ReviewFormProps = {
  initialType: ReviewType;
  privacyUrl?: string;
};

export const ReviewForm = ({ initialType, privacyUrl }: ReviewFormProps) => {
  const { dictionary, toPath } = useLocale();
  const { values, status, missing, isMissing, change, send } = useReviewForm(initialType);
  const { containerRef, isChecked, showMissing } = useMissingCheck<HTMLFormElement>();

  if (status === "sent") {
    return (
      <MessagePage
        title={dictionary.sent}
        action={<PrimaryButton href={toPath(ROUTES.menu)}>{dictionary.toMenu}</PrimaryButton>}
      />
    );
  }

  const isMissingName = isChecked && missing.authorName;
  const isMissingContent = isChecked && missing.content;
  const isMissingRating = isChecked && missing.rating;

  return (
    <form
      ref={containerRef}
      className="review-form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (isMissing) showMissing();
        else void send();
      }}
    >
      <Picker title={dictionary.reviewType} isRow>
        {REVIEW_TYPES.map((type) => (
          <Option key={type} isActive={type === values.type} onClick={() => change({ type })}>
            {dictionary.reviewTypes[type]}
          </Option>
        ))}
      </Picker>
      {values.type === "REVIEW" && (
        <RatingField
          title={dictionary.rating}
          hint={isMissingRating ? dictionary.ratingMissing : undefined}
          value={values.rating}
          isMissing={isMissingRating}
          onChange={(rating) => change({ rating })}
        />
      )}
      <TextField
        id="review-content"
        title={dictionary.content}
        hint={isMissingContent ? dictionary.contentMissing : undefined}
        value={values.content}
        maxLength={2000}
        isMissing={isMissingContent}
        isMultiline
        onChange={(content) => change({ content })}
      />
      <TextField
        id="review-author"
        title={dictionary.authorName}
        hint={isMissingName ? dictionary.authorNameMissing : undefined}
        value={values.authorName}
        maxLength={100}
        isMissing={isMissingName}
        onChange={(authorName) => change({ authorName })}
      />
      <TextField
        id="review-contact"
        title={dictionary.contact}
        hint={dictionary.contactHint}
        value={values.contact}
        maxLength={100}
        onChange={(contact) => change({ contact })}
      />
      <ConsentField
        isChecked={values.isConsentGiven}
        isMissing={isChecked && missing.consent}
        privacyUrl={privacyUrl}
        onChange={(isConsentGiven) => change({ isConsentGiven })}
      />
      <PrimaryButton isSubmit isDisabled={status === "sending"}>
        {status === "sending" ? dictionary.sending : dictionary.send}
      </PrimaryButton>
      {status === "failed" && <div className="review-form-error">{formatText(dictionary.sendError)}</div>}
      {status === "limited" && <div className="review-form-error">{formatText(dictionary.sendLimit)}</div>}
    </form>
  );
};

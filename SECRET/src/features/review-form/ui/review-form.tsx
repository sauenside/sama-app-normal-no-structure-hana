"use client";

import { useMemo } from "react";
import { useStore } from "@tanstack/react-form";
import {
  reviewDictionary,
  useUpdateReview,
  type Review,
} from "@/entities/review";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary, useLocale } from "@/shared/i18n";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { Rating } from "@/shared/ui/primitives/rating";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { FIELD_TAB, FORM_TABS, getFieldLabels } from "../model/form-tabs.config";
import { toFormValues, toReviewInput, type ReviewFormValues } from "../model/review-form.schema";
import { useReviewForm } from "../model/use-review-form";
import { MainTab } from "./tabs/main-tab";

type ReviewFormProps = {
  review: Review;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Отзыв показывают, скрывают или отвечают на него, предложение и жалобу отмечают разобранными
export const ReviewForm = ({ review, onCancel }: ReviewFormProps) => {
  const locale = useLocale();
  const dictionary = useDictionary(reviewDictionary);
  const common = useDictionary(commonDictionary);
  const updateReview = useUpdateReview();

  // Значения, с которыми форма открылась; после сохранения — новые значения записи
  const initialValues = useMemo(() => toFormValues(review), [review]);
  const form = useReviewForm(initialValues);
  const values = useStore(form.store, (state) => state.values);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    tabs: FORM_TABS,
    tabLabels: {},
    initialTab: "main",
    warnings: {},
    fieldTab: FIELD_TAB,
    fieldLabels: getFieldLabels(locale),
    serverErrors: toServerFieldErrors,
    errorMessages: dictionary.errors,
    savedMessage: dictionary.saved,
    save: (formValues: ReviewFormValues) =>
      updateReview.mutateAsync({ id: review.id, input: toReviewInput(formValues) }),
    // Сервер убирает лишние пробелы: форма показывает сохранённое
    onSaved: (saved) => form.reset(toFormValues(saved)),
  });

  return (
    <TabbedForm
      controller={controller}
      title={review.authorName}
      subtitle={review.rating ? <Rating value={review.rating} /> : dictionary.types[review.type]}
      submitLabel={common.save}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: <MainTab form={form} review={review} />,
        info: <RecordInfo record={review} />,
      }}
    />
  );
};

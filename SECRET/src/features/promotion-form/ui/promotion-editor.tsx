"use client";

import type { MediaPickerRender } from "@/entities/media";
import { promotionDictionary, usePromotion, usePromotionMetrics, type Promotion } from "@/entities/promotion";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { Spinner } from "@/shared/ui/primitives/spinner";
import { FormPageState } from "@/shared/ui/templates/form-page";
import { PromotionForm } from "./promotion-form";

type PromotionEditorProps = {
  // Есть — изменение этой акции, нет — создание
  promotionId?: string;
  renderMediaPicker: MediaPickerRender;
  onSaved: (promotion: Promotion) => void;
  onCancel: () => void;
};

// Форма открывается, когда загружено всё нужное: акция при изменении,
// а при создании — сколько их уже есть, чтобы новая встала последней
export const PromotionEditor = ({ promotionId, renderMediaPicker, onSaved, onCancel }: PromotionEditorProps) => {
  const dictionary = useDictionary(promotionDictionary);
  const editing = usePromotion(promotionId ?? null);
  const { data: metrics } = usePromotionMetrics();

  if (promotionId && editing.isError) {
    return <FormPageState>{formatText(dictionary.errors.PROMOTION_NOT_FOUND, TEXT_CASE.hint)}</FormPageState>;
  }

  if (promotionId ? !editing.data : !metrics) {
    return (
      <FormPageState>
        <Spinner size={ICON_SIZE.large} />
      </FormPageState>
    );
  }

  return (
    <PromotionForm
      // Другая акция — новая форма без старых значений
      key={promotionId ?? "new"}
      promotion={editing.data}
      defaultPosition={(metrics?.total ?? 0) + 1}
      renderMediaPicker={renderMediaPicker}
      onSaved={onSaved}
      onCancel={onCancel}
    />
  );
};

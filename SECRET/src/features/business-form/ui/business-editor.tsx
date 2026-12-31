"use client";

import { businessDictionary, useBusiness, useBusinessList, type Business } from "@/entities/business";
import type { MediaPickerRender } from "@/entities/media";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { Spinner } from "@/shared/ui/primitives/spinner";
import { FormPageState } from "@/shared/ui/templates/form-page";
import { BusinessForm } from "./business-form";

type BusinessEditorProps = {
  // Есть — изменение этого филиала, нет — создание
  businessId?: string;
  renderLogoPicker: MediaPickerRender;
  renderCoverPicker: MediaPickerRender;
  onSaved: (business: Business) => void;
  onCancel: () => void;
};

// Форма открывается, когда загружено всё нужное: филиал при изменении,
// а при создании — сколько их уже есть, чтобы новый встал последним
export const BusinessEditor = ({ businessId, ...formProps }: BusinessEditorProps) => {
  const dictionary = useDictionary(businessDictionary);
  const editing = useBusiness(businessId ?? null);
  const { data: list } = useBusinessList();

  if (businessId && editing.isError) {
    return <FormPageState>{formatText(dictionary.errors.BUSINESS_NOT_FOUND, TEXT_CASE.hint)}</FormPageState>;
  }

  if (businessId ? !editing.data : !list) {
    return (
      <FormPageState>
        <Spinner size={ICON_SIZE.large} />
      </FormPageState>
    );
  }

  return (
    <BusinessForm
      // Другой филиал — новая форма без старых значений
      key={businessId ?? "new"}
      business={editing.data}
      savedCount={list?.pages[0].total ?? 0}
      {...formProps}
    />
  );
};

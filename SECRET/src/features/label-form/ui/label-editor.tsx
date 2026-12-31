"use client";

import { labelDictionary, useLabel, useLabelMetrics, type Label } from "@/entities/label";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { Spinner } from "@/shared/ui/primitives/spinner";
import { FormPageState } from "@/shared/ui/templates/form-page";
import { LabelForm } from "./label-form";

type LabelEditorProps = {
  // Есть — изменение этой метки, нет — создание
  labelId?: string;
  onSaved: (label: Label) => void;
  onCancel: () => void;
};

// Форма открывается, когда загружено всё нужное: метка при изменении,
// а при создании — сколько их уже есть, чтобы новая встала последней
export const LabelEditor = ({ labelId, onSaved, onCancel }: LabelEditorProps) => {
  const dictionary = useDictionary(labelDictionary);
  const editing = useLabel(labelId ?? null);
  const { data: metrics } = useLabelMetrics();

  if (labelId && editing.isError) {
    return <FormPageState>{formatText(dictionary.errors.LABEL_NOT_FOUND, TEXT_CASE.hint)}</FormPageState>;
  }

  if (labelId ? !editing.data : !metrics) {
    return (
      <FormPageState>
        <Spinner size={ICON_SIZE.large} />
      </FormPageState>
    );
  }

  return (
    <LabelForm
      // Другая метка — новая форма без старых значений
      key={labelId ?? "new"}
      label={editing.data}
      defaultPosition={(metrics?.total ?? 0) + 1}
      onSaved={onSaved}
      onCancel={onCancel}
    />
  );
};

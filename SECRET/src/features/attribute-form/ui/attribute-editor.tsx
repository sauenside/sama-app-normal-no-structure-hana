"use client";

import { attributeDictionary, useAttribute, useAttributeMetrics, type Attribute } from "@/entities/attribute";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { Spinner } from "@/shared/ui/primitives/spinner";
import { FormPageState } from "@/shared/ui/templates/form-page";
import { AttributeForm } from "./attribute-form";

type AttributeEditorProps = {
  // Есть — изменение этого атрибута, нет — создание
  attributeId?: string;
  onSaved: (attribute: Attribute) => void;
  onCancel: () => void;
};

// Форма открывается, когда загружено всё нужное: атрибут при изменении,
// а при создании — сколько их уже есть, чтобы новый встал последним
export const AttributeEditor = ({ attributeId, onSaved, onCancel }: AttributeEditorProps) => {
  const dictionary = useDictionary(attributeDictionary);
  const editing = useAttribute(attributeId ?? null);
  const { data: metrics } = useAttributeMetrics();

  if (attributeId && editing.isError) {
    return <FormPageState>{formatText(dictionary.errors.ATTRIBUTE_NOT_FOUND, TEXT_CASE.hint)}</FormPageState>;
  }

  if (attributeId ? !editing.data : !metrics) {
    return (
      <FormPageState>
        <Spinner size={ICON_SIZE.large} />
      </FormPageState>
    );
  }

  return (
    <AttributeForm
      // Другой атрибут — новая форма без старых значений
      key={attributeId ?? "new"}
      attribute={editing.data}
      defaultPosition={(metrics?.total ?? 0) + 1}
      onSaved={onSaved}
      onCancel={onCancel}
    />
  );
};

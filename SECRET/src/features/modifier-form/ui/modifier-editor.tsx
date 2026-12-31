"use client";

import { modifierDictionary, useModifier, useModifierMetrics, type Modifier } from "@/entities/modifier";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { Spinner } from "@/shared/ui/primitives/spinner";
import { FormPageState } from "@/shared/ui/templates/form-page";
import { ModifierForm } from "./modifier-form";

type ModifierEditorProps = {
  // Есть — изменение этого модификатора, нет — создание
  modifierId?: string;
  onSaved: (modifier: Modifier) => void;
  onCancel: () => void;
};

// Форма открывается, когда загружено всё нужное: модификатор при изменении,
// а при создании — сколько их уже есть, чтобы новый встал последним
export const ModifierEditor = ({ modifierId, onSaved, onCancel }: ModifierEditorProps) => {
  const dictionary = useDictionary(modifierDictionary);
  const editing = useModifier(modifierId ?? null);
  const { data: metrics } = useModifierMetrics();

  if (modifierId && editing.isError) {
    return <FormPageState>{formatText(dictionary.errors.MODIFIER_NOT_FOUND, TEXT_CASE.hint)}</FormPageState>;
  }

  if (modifierId ? !editing.data : !metrics) {
    return (
      <FormPageState>
        <Spinner size={ICON_SIZE.large} />
      </FormPageState>
    );
  }

  return (
    <ModifierForm
      // Другой модификатор — новая форма без старых значений
      key={modifierId ?? "new"}
      modifier={editing.data}
      defaultPosition={(metrics?.total ?? 0) + 1}
      onSaved={onSaved}
      onCancel={onCancel}
    />
  );
};

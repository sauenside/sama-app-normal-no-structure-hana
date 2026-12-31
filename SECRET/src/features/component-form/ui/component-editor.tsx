"use client";

import { componentDictionary, useComponent, useComponentMetrics, type Component } from "@/entities/component";
import type { MediaPickerRender } from "@/entities/media";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { Spinner } from "@/shared/ui/primitives/spinner";
import { FormPageState } from "@/shared/ui/templates/form-page";
import { ComponentForm } from "./component-form";

type ComponentEditorProps = {
  // Есть — изменение этого компонента, нет — создание
  componentId?: string;
  renderMediaPicker: MediaPickerRender;
  onSaved: (component: Component) => void;
  onCancel: () => void;
};

// Форма открывается, когда загружено всё нужное: компонент при изменении,
// а при создании — сколько их уже есть, чтобы новый встал последним
export const ComponentEditor = ({ componentId, renderMediaPicker, onSaved, onCancel }: ComponentEditorProps) => {
  const dictionary = useDictionary(componentDictionary);
  const editing = useComponent(componentId ?? null);
  const { data: metrics } = useComponentMetrics();

  if (componentId && editing.isError) {
    return <FormPageState>{formatText(dictionary.errors.COMPONENT_NOT_FOUND, TEXT_CASE.hint)}</FormPageState>;
  }

  if (componentId ? !editing.data : !metrics) {
    return (
      <FormPageState>
        <Spinner size={ICON_SIZE.large} />
      </FormPageState>
    );
  }

  return (
    <ComponentForm
      // Другой компонент — новая форма без старых значений
      key={componentId ?? "new"}
      component={editing.data}
      defaultPosition={(metrics?.total ?? 0) + 1}
      renderMediaPicker={renderMediaPicker}
      onSaved={onSaved}
      onCancel={onCancel}
    />
  );
};

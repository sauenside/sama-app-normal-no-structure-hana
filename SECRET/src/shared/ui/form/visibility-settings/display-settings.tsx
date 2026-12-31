import type { ReactNode } from "react";
import { useStore } from "@tanstack/react-form";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import type { AnyForm } from "@/shared/lib/form";
import { Switch } from "../../controls/switch";
import { DisplayStatus } from "../../primitives/visibility-status";
import { SettingRow } from "../setting-row";
import { PositionField } from "./position-field";
import { VisibilityPanel } from "./visibility-panel";

type DisplaySettingsProps = {
  // Форма с полями isEnabled и position
  form: AnyForm;
  idPrefix: string;
  // Что будет, если выключить
  hint: string;
  // У публикаций места в списке нет, они идут по дате
  hasPosition?: boolean;
  // Дополнительные строки SettingRow
  children?: ReactNode;
};

// Переключатель «показывать покупателям» и место в списке — одинаково для записей без доступности
export const DisplaySettings = ({ form, idPrefix, hint, hasPosition = true, children }: DisplaySettingsProps) => {
  const common = useDictionary(commonDictionary);
  const isEnabled = useStore(form.store, (state) => state.values.isEnabled);

  return (
    <>
      <VisibilityPanel status={<DisplayStatus isEnabled={isEnabled} />}>
        <SettingRow
          controlId={`${idPrefix}-enabled`}
          label={common.showToCustomers}
          hint={hint}
          control={
            <Switch
              id={`${idPrefix}-enabled`}
              checked={isEnabled}
              onChange={(value) => form.setFieldValue("isEnabled", value)}
            />
          }
        />
        {children}
      </VisibilityPanel>
      {hasPosition && <PositionField form={form} idPrefix={idPrefix} />}
    </>
  );
};

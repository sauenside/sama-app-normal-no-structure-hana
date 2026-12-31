import { useStore } from "@tanstack/react-form";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import type { AnyForm } from "@/shared/lib/form";
import { getVisibility, type VisibilityLabels } from "@/shared/lib/visibility";
import { Switch } from "../../controls/switch";
import { VisibilityStatus } from "../../primitives/visibility-status";
import { SettingRow } from "../setting-row";
import { PositionField } from "./position-field";
import { VisibilityPanel } from "./visibility-panel";

type VisibilitySettingsProps = {
  // Форма с полями isActive, isEnabled и position
  form: AnyForm;
  idPrefix: string;
  labels?: VisibilityLabels;
  // Почему покупатели не увидят запись, даже если она показана, например «скрыт через категорию»
  note?: string;
  // Подписи второго переключателя, isActive
  activeLabel?: string;
  activeHint?: string;
};

// Два переключателя видимости и место в списке — одинаково для записей с двумя флагами
export const VisibilitySettings = ({
  form,
  idPrefix,
  labels,
  note,
  activeLabel,
  activeHint,
}: VisibilitySettingsProps) => {
  const common = useDictionary(commonDictionary);
  const isActive = useStore(form.store, (state) => state.values.isActive);
  const isEnabled = useStore(form.store, (state) => state.values.isEnabled);

  return (
    <>
      <VisibilityPanel
        status={<VisibilityStatus status={getVisibility({ isActive, isEnabled })} labels={labels} note={note} />}
      >
        <SettingRow
          controlId={`${idPrefix}-enabled`}
          label={common.showInCatalog}
          hint={common.showInCatalogHint}
          control={
            <Switch
              id={`${idPrefix}-enabled`}
              checked={isEnabled}
              onChange={(value) => form.setFieldValue("isEnabled", value)}
            />
          }
        />
        <SettingRow
          controlId={`${idPrefix}-active`}
          label={activeLabel ?? common.openable}
          hint={activeHint ?? common.openableHint}
          disabled={!isEnabled}
          control={
            <Switch
              id={`${idPrefix}-active`}
              checked={isActive}
              disabled={!isEnabled}
              onChange={(value) => form.setFieldValue("isActive", value)}
            />
          }
        />
      </VisibilityPanel>
      <PositionField form={form} idPrefix={idPrefix} />
    </>
  );
};

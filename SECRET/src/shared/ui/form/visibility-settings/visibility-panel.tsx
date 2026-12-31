import type { ReactNode } from "react";
import { commonDictionary } from "@/shared/config/dictionary";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { SettingList } from "../setting-row";
import "./visibility-settings.css";

type VisibilityPanelProps = {
  // Что видит покупатель при выбранных настройках
  status: ReactNode;
  // Строки SettingRow
  children: ReactNode;
};

// Переключатели видимости и итог «Сейчас для покупателей»
export const VisibilityPanel = ({ status, children }: VisibilityPanelProps) => {
  const common = useDictionary(commonDictionary);

  return (
    <div className="visibility-settings">
      <SettingList>{children}</SettingList>
      <div className="visibility-settings-summary">
        {formatText(common.nowForCustomers, TEXT_CASE.hint)}
        {status}
      </div>
    </div>
  );
};

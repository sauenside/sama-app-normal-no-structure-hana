import clsx from "clsx";
import { formatText } from "@/shared/lib/formatters";
import { useLocale } from "@/shared/providers";
import { Checkbox } from "@/shared/ui/controls/checkbox";
import { Hint } from "@/shared/ui/primitives/hint";
import "./consent-field.css";

type ConsentFieldProps = {
  isChecked: boolean;
  isMissing: boolean;
  // Политика лежит на сайте проекта, без адреса ссылки нет
  privacyUrl?: string;
  onChange: (isChecked: boolean) => void;
};

// Согласие на обработку персональных данных
export const ConsentField = ({ isChecked, isMissing, privacyUrl, onChange }: ConsentFieldProps) => {
  const { dictionary } = useLocale();

  return (
    <label className={clsx("check-field", isMissing && "is-missing")}>
      <Checkbox checked={isChecked} onChange={() => onChange(!isChecked)} />
      <div className="check-field-text">
        <div>{formatText(dictionary.consent)}</div>
        {isMissing && <Hint>{dictionary.consentMissing}</Hint>}
        {privacyUrl && (
          // В новой вкладке, иначе написанное в форме пропадёт
          <a href={privacyUrl} target="_blank" className="check-field-link">
            {formatText(dictionary.privacy)}
          </a>
        )}
      </div>
    </label>
  );
};

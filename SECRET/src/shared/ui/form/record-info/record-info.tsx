import type { ReactNode } from "react";
import clsx from "clsx";
import { commonDictionary } from "@/shared/config/dictionary";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary, useLocale } from "@/shared/i18n";
import { formatDate, formatText } from "@/shared/lib/formatters";
import "./record-info.css";

type RecordInfoRow = {
  label: string;
  value: ReactNode;
  // Моноширинный шрифт для id, slug и подобных значений
  mono?: boolean;
};

type RecordInfoProps = {
  record: { id: string; slug?: string; createdAt: string; updatedAt: string };
  // Свои строки сущности, например «Подкатегорий: 3»; идут после ID
  rows?: RecordInfoRow[];
};

// Служебные сведения о записи: ID, свои строки, адрес, даты
export const RecordInfo = ({ record, rows = [] }: RecordInfoProps) => {
  const locale = useLocale();
  const common = useDictionary(commonDictionary);
  const all: RecordInfoRow[] = [
    { label: "ID", value: record.id, mono: true },
    ...rows,
    ...(record.slug ? [{ label: common.fields.slug, value: record.slug, mono: true }] : []),
    { label: common.fields.createdAt, value: formatDate(record.createdAt, locale) },
    { label: common.fields.updatedAt, value: formatDate(record.updatedAt, locale) },
  ];

  return (
    <div className="record-info">
      {all.map((row) => (
        <div key={row.label} className="record-info-row">
          <div className="record-info-label">{formatText(row.label, TEXT_CASE.label)}</div>
          <div className={clsx("record-info-value", row.mono && "is-mono")}>{row.value}</div>
        </div>
      ))}
    </div>
  );
};

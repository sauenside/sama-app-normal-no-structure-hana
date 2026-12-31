"use client";

import { vacancyDictionary, useVacancy, useVacancyMetrics, type Vacancy } from "@/entities/vacancy";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { Spinner } from "@/shared/ui/primitives/spinner";
import { FormPageState } from "@/shared/ui/templates/form-page";
import { VacancyForm } from "./vacancy-form";

type VacancyEditorProps = {
  // Есть — изменение этой вакансии, нет — создание
  vacancyId?: string;
  onSaved: (vacancy: Vacancy) => void;
  onCancel: () => void;
};

// Форма открывается, когда загружено всё нужное: вакансия при изменении,
// а при создании — сколько их уже есть, чтобы новая встала последней
export const VacancyEditor = ({ vacancyId, onSaved, onCancel }: VacancyEditorProps) => {
  const dictionary = useDictionary(vacancyDictionary);
  const editing = useVacancy(vacancyId ?? null);
  const { data: metrics } = useVacancyMetrics();

  if (vacancyId && editing.isError) {
    return <FormPageState>{formatText(dictionary.errors.VACANCY_NOT_FOUND, TEXT_CASE.hint)}</FormPageState>;
  }

  if (vacancyId ? !editing.data : !metrics) {
    return (
      <FormPageState>
        <Spinner size={ICON_SIZE.large} />
      </FormPageState>
    );
  }

  return (
    <VacancyForm
      // Другая вакансия — новая форма без старых значений
      key={vacancyId ?? "new"}
      vacancy={editing.data}
      defaultPosition={(metrics?.total ?? 0) + 1}
      onSaved={onSaved}
      onCancel={onCancel}
    />
  );
};

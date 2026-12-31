"use client";

import { useRouter } from "next/navigation";
import { VacancyEditor } from "@/features/vacancy-form";
import { commonDictionary } from "@/shared/config/dictionary";
import { ROUTES } from "@/shared/config/routes";
import { useDictionary } from "@/shared/i18n";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

type VacancyEditorRouteProps = {
  // Есть — изменение, нет — создание
  vacancyId?: string;
};

// Страница формы вакансии. В шапке — стрелка назад к списку и название формы
export const VacancyEditorRoute = ({ vacancyId }: VacancyEditorRouteProps) => {
  const common = useDictionary(commonDictionary);
  const router = useRouter();
  useHeaderTitle(vacancyId ? common.pages.vacancy : common.pages.vacancyNew, ROUTES.vacancies);

  return (
    <FormPage>
      <VacancyEditor
        vacancyId={vacancyId}
        // Создали — открываем страницу новой вакансии; изменили — остаёмся
        onSaved={(saved) => {
          if (!vacancyId) router.push(ROUTES.vacancy(saved.id));
        }}
        onCancel={() => router.push(ROUTES.vacancies)}
      />
    </FormPage>
  );
};

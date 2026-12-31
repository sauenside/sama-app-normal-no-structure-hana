"use client";

import { useRouter } from "next/navigation";
import { LabelEditor } from "@/features/label-form";
import { commonDictionary } from "@/shared/config/dictionary";
import { ROUTES } from "@/shared/config/routes";
import { useDictionary } from "@/shared/i18n";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

type LabelEditorRouteProps = {
  // Есть — изменение, нет — создание
  labelId?: string;
};

// Страница формы метки. В шапке — стрелка назад к списку и название формы
export const LabelEditorRoute = ({ labelId }: LabelEditorRouteProps) => {
  const common = useDictionary(commonDictionary);
  const router = useRouter();
  useHeaderTitle(labelId ? common.pages.label : common.pages.labelNew, ROUTES.labels);

  return (
    <FormPage>
      <LabelEditor
        labelId={labelId}
        // Создали — открываем страницу новой метки; изменили — остаёмся
        onSaved={(saved) => {
          if (!labelId) router.push(ROUTES.label(saved.id));
        }}
        onCancel={() => router.push(ROUTES.labels)}
      />
    </FormPage>
  );
};

"use client";

import { useRouter } from "next/navigation";
import { ModifierEditor } from "@/features/modifier-form";
import { commonDictionary } from "@/shared/config/dictionary";
import { ROUTES } from "@/shared/config/routes";
import { useDictionary } from "@/shared/i18n";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

type ModifierEditorRouteProps = {
  // Есть — изменение, нет — создание
  modifierId?: string;
};

// Страница формы модификатора. В шапке — стрелка назад к списку и название формы
export const ModifierEditorRoute = ({ modifierId }: ModifierEditorRouteProps) => {
  const common = useDictionary(commonDictionary);
  const router = useRouter();
  useHeaderTitle(modifierId ? common.pages.modifier : common.pages.modifierNew, ROUTES.modifiers);

  return (
    <FormPage>
      <ModifierEditor
        modifierId={modifierId}
        // Создали — открываем страницу нового модификатора; изменили — остаёмся
        onSaved={(saved) => {
          if (!modifierId) router.push(ROUTES.modifier(saved.id));
        }}
        onCancel={() => router.push(ROUTES.modifiers)}
      />
    </FormPage>
  );
};

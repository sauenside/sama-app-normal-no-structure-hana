"use client";

import { useRouter } from "next/navigation";
import { AttributeEditor } from "@/features/attribute-form";
import { commonDictionary } from "@/shared/config/dictionary";
import { ROUTES } from "@/shared/config/routes";
import { useDictionary } from "@/shared/i18n";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

type AttributeEditorRouteProps = {
  // Есть — изменение, нет — создание
  attributeId?: string;
};

// Страница формы атрибута. В шапке — стрелка назад к списку и название формы
export const AttributeEditorRoute = ({ attributeId }: AttributeEditorRouteProps) => {
  const common = useDictionary(commonDictionary);
  const router = useRouter();
  useHeaderTitle(attributeId ? common.pages.attribute : common.pages.attributeNew, ROUTES.attributes);

  return (
    <FormPage>
      <AttributeEditor
        attributeId={attributeId}
        // Создали — открываем страницу нового атрибута; изменили — остаёмся
        onSaved={(saved) => {
          if (!attributeId) router.push(ROUTES.attribute(saved.id));
        }}
        onCancel={() => router.push(ROUTES.attributes)}
      />
    </FormPage>
  );
};

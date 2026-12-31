"use client";

import { useRouter } from "next/navigation";
import { componentDictionary } from "@/entities/component";
import { ComponentEditor } from "@/features/component-form";
import { MediaDropzone } from "@/features/media-upload";
import { commonDictionary } from "@/shared/config/dictionary";
import { ROUTES } from "@/shared/config/routes";
import { useDictionary } from "@/shared/i18n";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

type ComponentEditorRouteProps = {
  // Есть — изменение, нет — создание
  componentId?: string;
};

// Страница формы компонента. В шапке — стрелка назад к списку и название формы
export const ComponentEditorRoute = ({ componentId }: ComponentEditorRouteProps) => {
  const dictionary = useDictionary(componentDictionary);
  const common = useDictionary(commonDictionary);
  const router = useRouter();
  useHeaderTitle(componentId ? common.pages.component : common.pages.componentNew, ROUTES.components);

  return (
    <FormPage>
      <ComponentEditor
        componentId={componentId}
        renderMediaPicker={(pickerProps) => <MediaDropzone {...pickerProps} sizeHint={dictionary.pictureHint} />}
        // Создали — открываем страницу нового компонента; изменили — остаёмся
        onSaved={(saved) => {
          if (!componentId) router.push(ROUTES.component(saved.id));
        }}
        onCancel={() => router.push(ROUTES.components)}
      />
    </FormPage>
  );
};

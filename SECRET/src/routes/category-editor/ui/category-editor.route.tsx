"use client";

import { useRouter } from "next/navigation";
import { categoryDictionary } from "@/entities/category";
import { CategoryEditor } from "@/features/category-form";
import { MediaDropzone } from "@/features/media-upload";
import { commonDictionary } from "@/shared/config/dictionary";
import { ROUTES, type RouteOrigin } from "@/shared/config/routes";
import { useDictionary } from "@/shared/i18n";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

type CategoryEditorRouteProps = (
  | { mode: "create"; parentId: string | null }
  | { mode: "edit"; categoryId: string }
) & {
  from?: RouteOrigin;
};

// Страница формы категории: создание (в корень или в родителя) и изменение.
// В шапке — стрелка назад к списку или в меню и название формы
export const CategoryEditorRoute = (props: CategoryEditorRouteProps) => {
  const dictionary = useDictionary(categoryDictionary);
  const common = useDictionary(commonDictionary);
  const router = useRouter();
  const backHref = props.from === "menu" ? ROUTES.menu : ROUTES.categories;
  const categoryId = props.mode === "edit" ? props.categoryId : undefined;

  // Имя категории видно в строке над вкладками, в шапке — что за страница
  const title =
    props.mode === "edit" ? common.pages.category : props.parentId ? common.pages.subcategoryNew : common.pages.categoryNew;
  useHeaderTitle(title, backHref);

  return (
    <FormPage>
      <CategoryEditor
        categoryId={categoryId}
        parentId={props.mode === "create" ? props.parentId : null}
        renderMediaPicker={(pickerProps) => <MediaDropzone {...pickerProps} sizeHint={dictionary.pictureHint} />}
        // Создали — открываем страницу новой категории; изменили — остаёмся
        onSaved={(saved) => {
          if (props.mode === "create") router.push(ROUTES.category(saved.id, props.from));
        }}
        onCancel={() => router.push(backHref)}
      />
    </FormPage>
  );
};

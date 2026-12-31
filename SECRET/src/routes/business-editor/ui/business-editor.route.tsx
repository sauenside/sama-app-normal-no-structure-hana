"use client";

import { useRouter } from "next/navigation";
import { businessDictionary } from "@/entities/business";
import { BusinessEditor } from "@/features/business-form";
import { MediaDropzone } from "@/features/media-upload";
import { commonDictionary } from "@/shared/config/dictionary";
import { ROUTES } from "@/shared/config/routes";
import { useDictionary } from "@/shared/i18n";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

type BusinessEditorRouteProps = {
  // Есть — изменение, нет — создание
  businessId?: string;
};

// Страница формы филиала. В шапке — стрелка назад к списку и название формы
export const BusinessEditorRoute = ({ businessId }: BusinessEditorRouteProps) => {
  const dictionary = useDictionary(businessDictionary);
  const common = useDictionary(commonDictionary);
  const router = useRouter();
  useHeaderTitle(businessId ? common.pages.business : common.pages.businessNew, ROUTES.businesses);

  return (
    <FormPage>
      <BusinessEditor
        businessId={businessId}
        renderLogoPicker={(pickerProps) => <MediaDropzone {...pickerProps} sizeHint={dictionary.logoHint} />}
        renderCoverPicker={(pickerProps) => <MediaDropzone {...pickerProps} sizeHint={dictionary.coverHint} />}
        // Создали — открываем страницу нового филиала; изменили — остаёмся
        onSaved={(saved) => {
          if (!businessId) router.push(ROUTES.business(saved.id));
        }}
        onCancel={() => router.push(ROUTES.businesses)}
      />
    </FormPage>
  );
};

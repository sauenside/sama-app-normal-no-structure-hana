"use client";

import { useRouter } from "next/navigation";
import { promotionDictionary } from "@/entities/promotion";
import { MediaDropzone } from "@/features/media-upload";
import { PromotionEditor } from "@/features/promotion-form";
import { commonDictionary } from "@/shared/config/dictionary";
import { ROUTES } from "@/shared/config/routes";
import { useDictionary } from "@/shared/i18n";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

type PromotionEditorRouteProps = {
  // Есть — изменение, нет — создание
  promotionId?: string;
};

// Страница формы акции. В шапке — стрелка назад к списку и название формы
export const PromotionEditorRoute = ({ promotionId }: PromotionEditorRouteProps) => {
  const dictionary = useDictionary(promotionDictionary);
  const common = useDictionary(commonDictionary);
  const router = useRouter();
  useHeaderTitle(promotionId ? common.pages.promotion : common.pages.promotionNew, ROUTES.promotions);

  return (
    <FormPage>
      <PromotionEditor
        promotionId={promotionId}
        renderMediaPicker={(pickerProps) => <MediaDropzone {...pickerProps} sizeHint={dictionary.pictureHint} />}
        // Создали — открываем страницу новой акции; изменили — остаёмся
        onSaved={(saved) => {
          if (!promotionId) router.push(ROUTES.promotion(saved.id));
        }}
        onCancel={() => router.push(ROUTES.promotions)}
      />
    </FormPage>
  );
};

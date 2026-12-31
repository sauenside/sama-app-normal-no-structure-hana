"use client";

import { useRouter } from "next/navigation";
import { productDictionary } from "@/entities/product";
import { MediaGallery } from "@/features/media-upload";
import { ProductEditor } from "@/features/product-form";
import { commonDictionary } from "@/shared/config/dictionary";
import { ROUTES, type RouteOrigin } from "@/shared/config/routes";
import { useDictionary } from "@/shared/i18n";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

type ProductEditorRouteProps = {
  // Есть — изменение, нет — создание
  productId?: string;
  // В какой категории создать новый
  categoryId?: string;
  from?: RouteOrigin;
};

// Страница формы продукта. В шапке — стрелка назад к списку или в меню и название формы
export const ProductEditorRoute = ({ productId, categoryId, from }: ProductEditorRouteProps) => {
  const dictionary = useDictionary(productDictionary);
  const common = useDictionary(commonDictionary);
  const router = useRouter();
  const backHref = from === "menu" ? ROUTES.menu : ROUTES.products;
  useHeaderTitle(productId ? common.pages.product : common.pages.productNew, backHref);

  return (
    <FormPage>
      <ProductEditor
        productId={productId}
        categoryId={categoryId}
        renderMediaGallery={(galleryProps) => <MediaGallery {...galleryProps} sizeHint={dictionary.picturesHint} />}
        // Создали — открываем страницу нового продукта; изменили — остаёмся
        onSaved={(saved) => {
          if (!productId) router.push(ROUTES.product(saved.id, from));
        }}
        onCancel={() => router.push(backHref)}
      />
    </FormPage>
  );
};

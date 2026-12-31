"use client";

import type { MediaGalleryRender } from "@/entities/media";
import {
  productDictionary,
  useProduct,
  useProductMetrics,
  type Product,
} from "@/entities/product";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { Spinner } from "@/shared/ui/primitives/spinner";
import { FormPageState } from "@/shared/ui/templates/form-page";
import { useFormOptions } from "../model/use-form-options";
import { ProductForm } from "./product-form";

type ProductEditorProps = {
  // Есть — изменение этого продукта, нет — создание
  productId?: string;
  // В какой категории создать новый
  categoryId?: string;
  renderMediaGallery: MediaGalleryRender;
  onSaved: (product: Product) => void;
  onCancel: () => void;
};

// Форма открывается, когда загружено всё нужное: из чего собирают продукт, он сам при изменении,
// а при создании — сколько их уже есть, чтобы новый встал последним
export const ProductEditor = ({
  productId,
  categoryId,
  renderMediaGallery,
  onSaved,
  onCancel,
}: ProductEditorProps) => {
  const dictionary = useDictionary(productDictionary);
  const editing = useProduct(productId ?? null);
  const { data: metrics } = useProductMetrics();
  const { options, isError } = useFormOptions();

  if (productId && editing.isError) {
    return <FormPageState>{formatText(dictionary.errors.PRODUCT_NOT_FOUND, TEXT_CASE.hint)}</FormPageState>;
  }

  if (isError) {
    return <FormPageState>{formatText(dictionary.notOpened, TEXT_CASE.hint)}</FormPageState>;
  }

  if (!options || (productId ? !editing.data : !metrics)) {
    return (
      <FormPageState>
        <Spinner size={ICON_SIZE.large} />
      </FormPageState>
    );
  }

  return (
    <ProductForm
      // Другой продукт — новая форма без старых значений
      key={productId ?? "new"}
      product={editing.data}
      defaultPosition={(metrics?.total ?? 0) + 1}
      // Категорию из адреса могли удалить
      defaultCategoryId={options.categories.find(({ id }) => id === categoryId)?.id ?? ""}
      options={options}
      renderMediaGallery={renderMediaGallery}
      onSaved={onSaved}
      onCancel={onCancel}
    />
  );
};

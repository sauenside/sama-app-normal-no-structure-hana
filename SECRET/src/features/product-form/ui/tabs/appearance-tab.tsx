import { AppearanceSwitch, type MediaGalleryRender } from "@/entities/media";
import { productDictionary } from "@/entities/product";
import { useDictionary } from "@/shared/i18n";
import type { ProductForm } from "../../model/use-product-form";

const EMOJI_PRESETS = ["☕", "🍵", "🥤", "💧", "🍩", "🥐", "🍰", "🍪", "🥪", "🍕", "🍔", "👕", "👟", "💻", "📦", "🎁"];

type AppearanceTabProps = {
  form: ProductForm;
  renderMediaGallery: MediaGalleryRender;
};

// Загруженные фото остаются у продукта, даже если выбрать эмодзи или «нет»
export const AppearanceTab = ({ form, renderMediaGallery }: AppearanceTabProps) => {
  const dictionary = useDictionary(productDictionary);

  return (
    <AppearanceSwitch form={form} idPrefix="product" emojiPresets={EMOJI_PRESETS} pictureLabel={dictionary.pictures}>
      <form.Field name="pictures">
        {(field) =>
          renderMediaGallery({
            id: "product-pictures",
            value: field.state.value,
            onChange: (update) => field.handleChange(update),
            invalid: field.state.meta.errors.length > 0,
          })
        }
      </form.Field>
    </AppearanceSwitch>
  );
};

import { ProductsField } from "@/entities/product";
import { promotionDictionary } from "@/entities/promotion";
import { useDictionary } from "@/shared/i18n";
import type { PromotionForm } from "../../model/use-promotion-form";

// Продукты, на которые действует скидка
export const ProductsTab = ({ form }: { form: PromotionForm }) => {
  const dictionary = useDictionary(promotionDictionary);

  return (
    <form.Field name="products">
      {(field) => (
        <ProductsField
          hint={dictionary.productsHint}
          listLabel={dictionary.productsInPromotion}
          products={field.state.value}
          invalid={field.state.meta.errors.length > 0}
          onChange={(products) => field.handleChange(products)}
        />
      )}
    </form.Field>
  );
};

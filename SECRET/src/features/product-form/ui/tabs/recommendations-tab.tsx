import { ProductsField, productDictionary } from "@/entities/product";
import { useDictionary } from "@/shared/i18n";
import type { ProductForm } from "../../model/use-product-form";

type RecommendationsTabProps = {
  form: ProductForm;
  // Нет, пока продукт создаётся
  productId: string | undefined;
};

// Что предложить вместе с продуктом, в том порядке, в котором покупатель это увидит
export const RecommendationsTab = ({ form, productId }: RecommendationsTabProps) => {
  const dictionary = useDictionary(productDictionary);

  return (
    <form.Field name="recommendations">
      {(field) => (
        <ProductsField
          hint={dictionary.recommendations.hint}
          listLabel={dictionary.recommendations.list}
          products={field.state.value}
          invalid={field.state.meta.errors.length > 0}
          ordered
          getRefusal={({ id }) => (id === productId ? dictionary.recommendations.itself : undefined)}
          onChange={(products) => field.handleChange(products)}
        />
      )}
    </form.Field>
  );
};

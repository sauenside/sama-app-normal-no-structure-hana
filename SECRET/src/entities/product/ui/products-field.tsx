import { useDictionary } from "@/shared/i18n";
import { moveItem } from "@/shared/lib/collections";
import { EditableLine, EditableLines } from "@/shared/ui/form/editable-list";
import { Field } from "@/shared/ui/form/field";
import { Dropdown } from "@/shared/ui/overlays/dropdown";
import { productRefSchema, type ProductRef } from "../model/schemas";
import { productDictionary } from "../dictionary/product.dictionary";
import { ProductCell } from "./product-cell";
import { ProductMenu, type GetRefusal } from "./product-menu";

type ProductsFieldProps = {
  hint: string;
  // Подпись над выбранными, к ней добавится их число
  listLabel: string;
  products: ProductRef[];
  onChange: (products: ProductRef[]) => void;
  invalid?: boolean;
  // Покупатель увидит их в этом порядке
  ordered?: boolean;
  getRefusal?: GetRefusal;
};

// Выбор продуктов для другой записи: меню с поиском и список выбранных
export const ProductsField = ({
  hint,
  listLabel,
  products,
  onChange,
  invalid,
  ordered,
  getRefusal,
}: ProductsFieldProps) => {
  const dictionary = useDictionary(productDictionary);
  const remove = (productId: string) => onChange(products.filter(({ id }) => id !== productId));

  return (
    <>
      <Field label={dictionary.picker.add} hint={hint}>
        <Dropdown label={dictionary.picker.choose} variant="block" invalid={invalid}>
          {() => (
            <ProductMenu
              selectedIds={products.map(({ id }) => id)}
              getRefusal={getRefusal}
              onToggle={(product) => {
                if (products.some(({ id }) => id === product.id)) remove(product.id);
                // Из строки списка нужны только поля, которые есть у продукта в другой записи
                else onChange([...products, productRefSchema.parse(product)]);
              }}
            />
          )}
        </Dropdown>
      </Field>

      {products.length > 0 && (
        <Field label={`${listLabel}: ${products.length}`}>
          <EditableLines>
            {products.map((product, index) => (
              <EditableLine
                key={product.id}
                field={<ProductCell product={product} />}
                order={
                  ordered
                    ? {
                        isFirst: index === 0,
                        isLast: index === products.length - 1,
                        onMoveUp: () => onChange(moveItem(products, index, index - 1)),
                        onMoveDown: () => onChange(moveItem(products, index, index + 1)),
                      }
                    : undefined
                }
                onRemove={() => remove(product.id)}
              />
            ))}
          </EditableLines>
        </Field>
      )}
    </>
  );
};

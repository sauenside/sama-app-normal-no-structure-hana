import { useStore } from "@tanstack/react-form";
import { ComponentMenu, type ComponentOption } from "@/entities/component";
import { productDictionary } from "@/entities/product";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { EditableList } from "@/shared/ui/form/editable-list";
import { Field } from "@/shared/ui/form/field";
import { Dropdown } from "@/shared/ui/overlays/dropdown";
import { createComponent } from "../../model/product-form.schema";
import type { ProductForm } from "../../model/use-product-form";
import { ComponentRow } from "./component-row";

type ComponentsTabProps = {
  form: ProductForm;
  options: ComponentOption[];
};

// Из чего состоит продукт, в том порядке, в котором состав увидит покупатель
export const ComponentsTab = ({ form, options }: ComponentsTabProps) => {
  const dictionary = useDictionary(productDictionary);
  const rows = useStore(form.store, (state) => state.values.components);
  const notAdded = options.filter(({ id }) => !rows.some(({ componentId }) => componentId === id));

  return (
    <>
      <Field
        label={dictionary.components.add}
        hint={dictionary.components.hint}
      >
        <Dropdown label={dictionary.components.choose} variant="block">
          {() => (
            <ComponentMenu
              options={notAdded}
              emptyText={
                options.length === 0
                  ? dictionary.components.empty
                  : dictionary.components.allAdded
              }
              onSelect={({ id }) => form.pushFieldValue("components", createComponent(id, rows.at(-1)))}
            />
          )}
        </Dropdown>
      </Field>

      {rows.length > 0 && (
        <EditableList
          title={formatText(dictionary.tabs.components, TEXT_CASE.label)}
          valueTitle={formatText(dictionary.components.amount, TEXT_CASE.label)}
        >
          {rows.map((row, index) => {
            const component = options.find(({ id }) => id === row.componentId);

            return (
              component && (
                <ComponentRow
                  key={row.componentId}
                  form={form}
                  row={row}
                  component={component}
                  index={index}
                  isLast={index === rows.length - 1}
                />
              )
            );
          })}
        </EditableList>
      )}
    </>
  );
};

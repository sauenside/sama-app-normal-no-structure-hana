import { useStore } from "@tanstack/react-form";
import type { ComponentOption } from "@/entities/component";
import { selectionLabel, type ModifierChoice } from "@/entities/modifier";
import { productDictionary } from "@/entities/product";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary, useLocale } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { nameWithNote, searchText } from "@/shared/lib/localized";
import { EditableList } from "@/shared/ui/form/editable-list";
import { Field } from "@/shared/ui/form/field";
import { Dropdown, MenuItem, MenuOptions } from "@/shared/ui/overlays/dropdown";
import type { ProductForm } from "../../model/use-product-form";
import { ModifierRow } from "./modifier-row";

type ModifiersTabProps = {
  form: ProductForm;
  options: ModifierChoice[];
  // Все компоненты: из них берутся те, что есть в составе
  components: ComponentOption[];
};

// Что покупатель выбирает к продукту, в том порядке, в котором он это увидит
export const ModifiersTab = ({ form, options, components }: ModifiersTabProps) => {
  const locale = useLocale();
  const dictionary = useDictionary(productDictionary);
  const rows = useStore(form.store, (state) => state.values.modifiers);
  const composition = useStore(form.store, (state) => state.values.components);
  const notAdded = options.filter(({ id }) => !rows.some(({ modifierId }) => modifierId === id));
  const composed = composition.flatMap(({ componentId }) => components.find(({ id }) => id === componentId) ?? []);

  return (
    <>
      <Field
        label={dictionary.modifiers.add}
        hint={
          composed.length > 0
            ? dictionary.modifiers.replaceHint
            : dictionary.modifiers.hint
        }
      >
        <Dropdown label={dictionary.modifiers.choose} variant="block">
          {() => (
            <MenuOptions
              options={notAdded}
              getText={searchText}
              placeholder={dictionary.modifiers.search}
              emptyText={
                options.length === 0
                  ? dictionary.modifiers.empty
                  : dictionary.modifiers.allAdded
              }
            >
              {(option) => (
                <MenuItem
                  key={option.id}
                  hint={option.isEnabled ? selectionLabel(option, locale) : dictionary.statuses.hidden}
                  onClick={() => form.pushFieldValue("modifiers", { modifierId: option.id, replacedComponentId: null })}
                >
                  {nameWithNote(option, locale)}
                </MenuItem>
              )}
            </MenuOptions>
          )}
        </Dropdown>
      </Field>

      {rows.length > 0 && (
        <EditableList title={formatText(dictionary.modifiers.title, TEXT_CASE.label)}>
          {rows.map((row, index) => {
            const modifier = options.find(({ id }) => id === row.modifierId);

            return (
              modifier && (
                <ModifierRow
                  key={row.modifierId}
                  form={form}
                  row={row}
                  modifier={modifier}
                  components={composed}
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

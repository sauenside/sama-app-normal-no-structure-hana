import { ComponentMedia, componentMarksLabel, type ComponentOption } from "@/entities/component";
import { componentUnitSchema, productDictionary } from "@/entities/product";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary, useLocale } from "@/shared/i18n";
import { nameWithNote } from "@/shared/lib/localized";
import { Checkbox } from "@/shared/ui/controls/checkbox";
import { Input } from "@/shared/ui/controls/input";
import { EditableListRow } from "@/shared/ui/form/editable-list";
import { Dropdown, MenuItem } from "@/shared/ui/overlays/dropdown";
import { TextCell } from "@/shared/ui/primitives/text-cell";
import type { ComponentFormValues } from "../../model/product-form.schema";
import type { ProductForm } from "../../model/use-product-form";

type ComponentRowProps = {
  form: ProductForm;
  row: ComponentFormValues;
  component: ComponentOption;
  index: number;
  isLast: boolean;
};

// Одна строка состава: сколько компонента и может ли покупатель от него отказаться
export const ComponentRow = ({ form, row, component, index, isLast }: ComponentRowProps) => {
  const locale = useLocale();
  const dictionary = useDictionary(productDictionary);
  const common = useDictionary(commonDictionary);
  const change = (patch: Partial<ComponentFormValues>) =>
    form.setFieldValue(`components[${index}]`, (current) => ({ ...current, ...patch }));

  const remove = () => {
    form.removeFieldValue("components", index);
    // Модификатор больше не может заменить то, чего нет в составе
    form.setFieldValue("modifiers", (modifiers) =>
      modifiers.map((modifier) =>
        modifier.replacedComponentId === component.id ? { ...modifier, replacedComponentId: null } : modifier,
      ),
    );
  };

  return (
    <EditableListRow
      field={
        <TextCell
          strong
          hint={componentMarksLabel(component, locale)}
          media={
            <ComponentMedia mediaType={component.mediaType} emoji={component.emoji} picture={component.picture} />
          }
        >
          {nameWithNote(component, locale)}
        </TextCell>
      }
      valueField={
        <form.Field name={`components[${index}].amount`}>
          {(field) => (
            <Input
              inputMode="decimal"
              value={field.state.value}
              placeholder={common.unset}
              autoComplete="off"
              invalid={field.state.meta.errors.length > 0}
              onChange={(event) => field.handleChange(event.target.value)}
            />
          )}
        </form.Field>
      }
      order={{
        isFirst: index === 0,
        isLast,
        onMoveUp: () => form.swapFieldValues("components", index, index - 1),
        onMoveDown: () => form.swapFieldValues("components", index, index + 1),
      }}
      onRemove={remove}
    >
      <Dropdown label={dictionary.shortUnits[row.unit]} variant="compact" textCase="none">
        {(close) =>
          componentUnitSchema.options.map((unit) => (
            <MenuItem
              key={unit}
              checked={unit === row.unit}
              textCase="none"
              onClick={() => {
                change({ unit });
                close();
              }}
            >
              {dictionary.shortUnits[unit]}
            </MenuItem>
          ))
        }
      </Dropdown>
      <Checkbox
        label={dictionary.components.removable}
        checked={row.isRemovable}
        onChange={() => change({ isRemovable: !row.isRemovable })}
      />
    </EditableListRow>
  );
};

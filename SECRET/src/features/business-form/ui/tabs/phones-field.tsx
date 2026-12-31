import { useStore } from "@tanstack/react-form";
import { Plus } from "lucide-react";
import { businessDictionary } from "@/entities/business";
import { ICON_SIZE, ICON_STROKE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { Button } from "@/shared/ui/controls/button";
import { Input } from "@/shared/ui/controls/input";
import { EditableLine, EditableLines } from "@/shared/ui/form/editable-list";
import { Field } from "@/shared/ui/form/field";
import { FormActions } from "@/shared/ui/form/form-actions";
import { PHONES_MAX } from "../../model/business-form.schema";
import type { BusinessForm } from "../../model/use-business-form";

// Сколько угодно номеров до PHONES_MAX, первый — основной
export const PhonesField = ({ form }: { form: BusinessForm }) => {
  const dictionary = useDictionary(businessDictionary);
  const phones = useStore(form.store, (state) => state.values.phones);

  return (
    <Field label={dictionary.phones} hint={dictionary.phonesHint}>
      <EditableLines>
        {phones.map((_, index) => (
          <EditableLine
            key={index}
            field={
              <form.Field name={`phones[${index}]`}>
                {(field) => (
                  <Input
                    type="tel"
                    autoComplete="off"
                    value={field.state.value}
                    placeholder="+7 700 000 00 00"
                    invalid={field.state.meta.errors.length > 0}
                    onChange={(event) => field.handleChange(event.target.value)}
                  />
                )}
              </form.Field>
            }
            order={{
              isFirst: index === 0,
              isLast: index === phones.length - 1,
              onMoveUp: () => form.swapFieldValues("phones", index, index - 1),
              onMoveDown: () => form.swapFieldValues("phones", index, index + 1),
            }}
            onRemove={() => form.removeFieldValue("phones", index)}
          />
        ))}
      </EditableLines>

      {phones.length < PHONES_MAX && (
        <FormActions>
          <Button onClick={() => form.pushFieldValue("phones", "")}>
            <Plus size={ICON_SIZE.medium} strokeWidth={ICON_STROKE.bold} />
            {dictionary.addPhone}
          </Button>
        </FormActions>
      )}
    </Field>
  );
};

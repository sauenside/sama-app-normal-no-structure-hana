import { businessDictionary } from "@/entities/business";
import type { MediaPickerRender } from "@/entities/media";
import { useDictionary } from "@/shared/i18n";
import { Button } from "@/shared/ui/controls/button";
import { Field } from "@/shared/ui/form/field";
import { FormActions } from "@/shared/ui/form/form-actions";
import type { BusinessForm } from "../../model/use-business-form";

type AppearanceTabProps = {
  form: BusinessForm;
  renderLogoPicker: MediaPickerRender;
  renderCoverPicker: MediaPickerRender;
};

// Логотип и большое фото вверху сайта, оба необязательны
export const AppearanceTab = ({ form, renderLogoPicker, renderCoverPicker }: AppearanceTabProps) => {
  const dictionary = useDictionary(businessDictionary);
  const pictures = [
    { name: "logo", label: dictionary.logo, removeLabel: dictionary.removeLogo, renderPicker: renderLogoPicker },
    { name: "cover", label: dictionary.cover, removeLabel: dictionary.removeCover, renderPicker: renderCoverPicker },
  ] as const;

  return pictures.map(({ name, label, removeLabel, renderPicker }) => (
    <form.Field key={name} name={name}>
      {(field) => (
        <Field label={label}>
          {renderPicker({
            id: `business-${name}`,
            value: field.state.value,
            onChange: (media) => field.handleChange(media),
            invalid: field.state.meta.errors.length > 0,
          })}
          {field.state.value && (
            <FormActions>
              <Button onClick={() => field.handleChange(null)}>{removeLabel}</Button>
            </FormActions>
          )}
        </Field>
      )}
    </form.Field>
  ));
};

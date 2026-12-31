import type { MediaPickerRender } from "@/entities/media";
import { promotionDictionary } from "@/entities/promotion";
import { useDictionary } from "@/shared/i18n";
import { DEFAULT_COLOR } from "@/shared/lib/color";
import { Button } from "@/shared/ui/controls/button";
import { ColorInput } from "@/shared/ui/controls/color-input";
import { Field } from "@/shared/ui/form/field";
import { FormActions } from "@/shared/ui/form/form-actions";
import type { PromotionForm } from "../../model/use-promotion-form";

type PictureTabProps = {
  form: PromotionForm;
  renderMediaPicker: MediaPickerRender;
};

// Цвет и картинка акции, оба необязательные
export const PictureTab = ({ form, renderMediaPicker }: PictureTabProps) => {
  const dictionary = useDictionary(promotionDictionary);

  return (
    <>
      <form.Field name="color">
        {(field) => (
          <>
            <Field label={dictionary.color} inline hint={dictionary.colorHint}>
              {field.state.value ? (
                <ColorInput value={field.state.value} onChange={(color) => field.handleChange(color)} />
              ) : (
                <Button onClick={() => field.handleChange(DEFAULT_COLOR)}>{dictionary.chooseColor}</Button>
              )}
            </Field>
            {field.state.value && (
              <FormActions>
                <Button onClick={() => field.handleChange(null)}>{dictionary.removeColor}</Button>
              </FormActions>
            )}
          </>
        )}
      </form.Field>

      <form.Field name="picture">
        {(field) => (
          <>
            {renderMediaPicker({
              id: "promotion-picture",
              value: field.state.value,
              onChange: (media) => field.handleChange(media),
              invalid: field.state.meta.errors.length > 0,
            })}
            {field.state.value && (
              <FormActions>
                <Button onClick={() => field.handleChange(null)}>{dictionary.removePicture}</Button>
              </FormActions>
            )}
          </>
        )}
      </form.Field>
    </>
  );
};

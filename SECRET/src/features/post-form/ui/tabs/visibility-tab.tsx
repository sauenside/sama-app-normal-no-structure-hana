import { postDictionary } from "@/entities/post";
import { useDictionary } from "@/shared/i18n";
import { DateTimeInput } from "@/shared/ui/controls/date-time-input";
import { Switch } from "@/shared/ui/controls/switch";
import { Field } from "@/shared/ui/form/field";
import { SettingRow } from "@/shared/ui/form/setting-row";
import { DisplaySettings } from "@/shared/ui/form/visibility-settings";
import type { PostForm } from "../../model/use-post-form";

// Открывается ли публикация, есть ли в новостях и с какого дня
export const VisibilityTab = ({ form }: { form: PostForm }) => {
  const dictionary = useDictionary(postDictionary);

  return (
    <>
      <DisplaySettings
        form={form}
        idPrefix="post"
        hint={dictionary.showHint}
        hasPosition={false}
      >
        <form.Field name="isListed">
          {(field) => (
            <SettingRow
              controlId="post-listed"
              label={dictionary.showInNews}
              hint={dictionary.showInNewsHint}
              control={
                <Switch
                  id="post-listed"
                  checked={field.state.value}
                  onChange={(value) => field.handleChange(value)}
                />
              }
            />
          )}
        </form.Field>
      </DisplaySettings>

      <form.Field name="publishedAt">
        {(field) => (
          <Field
            label={dictionary.publishedAt}
            htmlFor="post-published-at"
            hint={dictionary.publishedAtHint}
          >
            <DateTimeInput
              id="post-published-at"
              value={field.state.value}
              invalid={field.state.meta.errors.length > 0}
              onChange={(value) => field.handleChange(value)}
            />
          </Field>
        )}
      </form.Field>
    </>
  );
};

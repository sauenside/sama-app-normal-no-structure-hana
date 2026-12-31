import { useStore } from "@tanstack/react-form";
import { LabelBadge, labelDictionary } from "@/entities/label";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import { ColorInput } from "@/shared/ui/controls/color-input";
import { EmojiPicker } from "@/shared/ui/form/emoji-picker";
import { Field } from "@/shared/ui/form/field";
import type { LabelForm } from "../../model/use-label-form";

const EMOJI_PRESETS = ["🆕", "🔥", "⭐", "👑", "💎", "❤️", "⚡", "⏰", "🎁", "🏆", "🌶️", "🌱", "🥦", "❄️", "♻️", "👍"];

// Цвет и эмодзи метки, сверху сразу видно, что получится
export const AppearanceTab = ({ form }: { form: LabelForm }) => {
  const dictionary = useDictionary(labelDictionary);
  const common = useDictionary(commonDictionary);
  const values = useStore(form.store, (state) => state.values);

  return (
    <>
      <Field label={dictionary.preview} inline>
        <LabelBadge label={values} />
      </Field>

      <form.Field name="color">
        {(field) => (
          <Field label={dictionary.color} inline>
            <ColorInput value={field.state.value} onChange={(color) => field.handleChange(color)} />
          </Field>
        )}
      </form.Field>

      <form.Field name="emoji">
        {(field) => (
          <Field label={common.fields.emoji} hint={dictionary.emojiHint}>
            <EmojiPicker
              id="label-emoji"
              value={field.state.value}
              onChange={(emoji) => field.handleChange(emoji)}
              presets={EMOJI_PRESETS}
              invalid={field.state.meta.errors.length > 0}
              optional
            />
          </Field>
        )}
      </form.Field>
    </>
  );
};

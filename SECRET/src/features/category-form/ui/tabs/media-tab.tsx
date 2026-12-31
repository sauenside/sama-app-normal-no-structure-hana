import { AppearanceFields, type MediaPickerRender } from "@/entities/media";
import type { CategoryForm } from "../../model/use-category-form";

const EMOJI_PRESETS = ["🥛", "🧀", "🥩", "🍞", "🍎", "🥕", "🌾", "🧃", "☕", "🧊", "🧴", "🧸", "🔌", "🐾", "🎁", "🏷️"];

type MediaTabProps = {
  form: CategoryForm;
  renderMediaPicker: MediaPickerRender;
};

export const MediaTab = ({ form, renderMediaPicker }: MediaTabProps) => (
  <AppearanceFields
    form={form}
    idPrefix="category"
    emojiPresets={EMOJI_PRESETS}
    renderMediaPicker={renderMediaPicker}
  />
);

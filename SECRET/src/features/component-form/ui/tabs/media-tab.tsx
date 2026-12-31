import { AppearanceFields, type MediaPickerRender } from "@/entities/media";
import type { ComponentForm } from "../../model/use-component-form";

const EMOJI_PRESETS = ["☕", "🥛", "🍫", "🍯", "🥜", "🌾", "🥚", "🧀", "🥓", "🍗", "🐟", "🍅", "🧅", "🌿", "🧵", "🪵"];

type MediaTabProps = {
  form: ComponentForm;
  renderMediaPicker: MediaPickerRender;
};

export const MediaTab = ({ form, renderMediaPicker }: MediaTabProps) => (
  <AppearanceFields
    form={form}
    idPrefix="component"
    emojiPresets={EMOJI_PRESETS}
    renderMediaPicker={renderMediaPicker}
  />
);

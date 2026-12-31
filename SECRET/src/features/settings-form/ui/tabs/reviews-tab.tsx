import { settingsDictionary } from "@/entities/settings";
import { useDictionary } from "@/shared/i18n";
import type { SettingsForm } from "../../model/use-settings-form";
import { SettingCheck } from "./setting-check";

// Видят ли покупатели одобренные отзывы
export const ReviewsTab = ({ form }: { form: SettingsForm }) => {
  const dictionary = useDictionary(settingsDictionary);

  return (
    <SettingCheck form={form} name="showReviews" label={dictionary.showReviews} hint={dictionary.showReviewsHint} />
  );
};

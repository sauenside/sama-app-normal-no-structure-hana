import { settingsDictionary } from "@/entities/settings";
import { useDictionary } from "@/shared/i18n";
import { SettingList } from "@/shared/ui/form/setting-row";
import { Hint } from "@/shared/ui/primitives/hint";
import type { SettingsForm } from "../../model/use-settings-form";
import { SettingCheck } from "./setting-check";

// Какие разделы есть в меню сайта
export const SectionsTab = ({ form }: { form: SettingsForm }) => {
  const dictionary = useDictionary(settingsDictionary);

  return (
    <>
      <Hint>{dictionary.sectionsHint}</Hint>
      <SettingList>
        <SettingCheck
          form={form}
          name="showPromotions"
          label={dictionary.showPromotions}
          hint={dictionary.showPromotionsHint}
        />
        <SettingCheck form={form} name="showPosts" label={dictionary.showPosts} />
        <SettingCheck form={form} name="showVacancies" label={dictionary.showVacancies} />
      </SettingList>
    </>
  );
};

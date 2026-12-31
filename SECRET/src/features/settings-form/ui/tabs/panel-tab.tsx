import { useMutation } from "@tanstack/react-query";
import { settingsDictionary } from "@/entities/settings";
import { commonDictionary } from "@/shared/config/dictionary";
import { LOCALE_LABEL, LOCALES } from "@/shared/config/locale";
import { setOwnLocale, useDictionary, useOwnLocale } from "@/shared/i18n";
import { Segmented } from "@/shared/ui/controls/segmented";
import { Field } from "@/shared/ui/form/field";
import { toast } from "@/shared/ui/overlays/toast";

// Значение «как на сайте»: сегментам нужна строка
const SITE = "site";

// Язык панели для себя: меняется сразу, без «Сохранить», и только в этом браузере
export const PanelTab = () => {
  const dictionary = useDictionary(settingsDictionary);
  const common = useDictionary(commonDictionary);
  const ownLocale = useOwnLocale();
  const { mutate, isPending } = useMutation({
    mutationFn: setOwnLocale,
    onError: () => toast.error(common.notSaved),
  });

  return (
    <Field label={dictionary.panelLocale} hint={dictionary.panelLocaleHint}>
      <Segmented
        options={[
          { value: SITE, label: dictionary.sameAsSite },
          ...LOCALES.map((locale) => ({ value: locale, label: LOCALE_LABEL[locale] })),
        ]}
        value={ownLocale ?? SITE}
        disabled={isPending}
        onChange={(value) => mutate(value === SITE ? null : value)}
      />
    </Field>
  );
};

import { postDictionary } from "@/entities/post";
import { useDefaultLocale } from "@/entities/settings";
import type { Locale } from "@/shared/config/locale";
import { useDictionary } from "@/shared/i18n";
import { LocalizedFields } from "@/shared/ui/form/localized-fields";
import { SlugField, followName } from "@/shared/ui/form/slug-field";
import type { PostForm } from "../../model/use-post-form";

type MainTabProps = {
  form: PostForm;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  enabledLocales: readonly Locale[];
};

// Заголовок и текст на трёх языках и адрес на сайте
export const MainTab = ({ form, locale, onLocaleChange, enabledLocales }: MainTabProps) => {
  const defaultLocale = useDefaultLocale();
  const dictionary = useDictionary(postDictionary);

  return (
    <>
      <LocalizedFields
        form={form}
        nameField={{ key: "title", label: dictionary.title, missingHint: dictionary.noTitle }}
        descriptionField={{ key: "content", label: dictionary.content, rows: 12 }}
        idPrefix="post"
        locale={locale}
        onLocaleChange={onLocaleChange}
        enabledLocales={enabledLocales}
        namePlaceholder={postDictionary[locale].titlePlaceholder}
        descriptionPlaceholder={dictionary.contentPlaceholder}
        onNameChange={followName(form, "title", defaultLocale)}
      />
      <SlugField
        form={form}
        idPrefix="post"
        placeholder="kofemashina-1961-goda"
        hint={dictionary.slugHint}
      />
    </>
  );
};

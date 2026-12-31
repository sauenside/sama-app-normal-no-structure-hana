import { vacancyDictionary, type Vacancy } from "@/entities/vacancy";
import { useDictionary, useLocale } from "@/shared/i18n";
import { displayName } from "@/shared/lib/localized";
import { TextCell } from "@/shared/ui/primitives/text-cell";

export const NameCell = ({ vacancy }: { vacancy: Vacancy }) => {
  const locale = useLocale();
  const dictionary = useDictionary(vacancyDictionary);

  return (
    <TextCell strong hint={dictionary.employmentTypes[vacancy.employmentType]}>
      {displayName(vacancy, locale)}
    </TextCell>
  );
};

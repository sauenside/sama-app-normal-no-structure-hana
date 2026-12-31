import { useBusinessList } from "@/entities/business";
import { settingsDictionary } from "@/entities/settings";
import { NAME_ANIMATIONS } from "@/shared/config/name-animation";
import { useDictionary, useLocale } from "@/shared/i18n";
import { displayName } from "@/shared/lib/localized";
import { Button } from "@/shared/ui/controls/button";
import { Field } from "@/shared/ui/form/field";
import { AnimatedText } from "@/shared/ui/primitives/animated-text";
import type { SettingsForm } from "../../model/use-settings-form";
import "./animation-tab.css";

// Анимация названия в шапке сайта: сверху пример, нажатие на вариант сразу его показывает
export const AnimationTab = ({ form }: { form: SettingsForm }) => {
  const locale = useLocale();
  const dictionary = useDictionary(settingsDictionary);
  const { data: businesses } = useBusinessList();
  const business = businesses?.pages.flatMap(({ items }) => items).find(({ isDefault }) => isDefault);

  return (
    <form.Field name="nameAnimation">
      {(field) => (
        <Field label={dictionary.nameAnimation} hint={dictionary.nameAnimationHint}>
          <div className="animation-preview">
            {business && <AnimatedText animation={field.state.value}>{displayName(business, locale)}</AnimatedText>}
          </div>
          <div className="animation-options">
            {NAME_ANIMATIONS.map((animation) => (
              <Button
                key={animation}
                variant={animation === field.state.value ? "primary" : "default"}
                onClick={() => field.handleChange(animation)}
              >
                {dictionary.nameAnimations[animation]}
              </Button>
            ))}
          </div>
        </Field>
      )}
    </form.Field>
  );
};

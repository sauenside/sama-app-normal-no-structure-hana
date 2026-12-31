import { useStore } from "@tanstack/react-form";
import { WEEKDAYS, businessDictionary } from "@/entities/business";
import { useDictionary } from "@/shared/i18n";
import { INCOMPLETE_DATE } from "@/shared/lib/date-input";
import { Button } from "@/shared/ui/controls/button";
import { DateTimeInput } from "@/shared/ui/controls/date-time-input";
import { Field } from "@/shared/ui/form/field";
import { FormActions } from "@/shared/ui/form/form-actions";
import { Hint } from "@/shared/ui/primitives/hint";
import type { DayFormValues } from "../../model/business-form.schema";
import type { BusinessForm } from "../../model/use-business-form";
import "./schedule-tab.css";

const DAY_FIELDS = ["opensAt", "closesAt"] as const;

// Часы работы на каждый день недели
export const ScheduleTab = ({ form }: { form: BusinessForm }) => {
  const dictionary = useDictionary(businessDictionary);
  const schedule = useStore(form.store, (state) => state.values.schedule);

  // Что получится из введённого времени; обычный рабочий день пояснения не требует
  const dayHint = ({ opensAt, closesAt }: DayFormValues) => {
    if (!opensAt && !closesAt) return dictionary.dayOff;
    if (!opensAt || !closesAt || [opensAt, closesAt].includes(INCOMPLETE_DATE)) return undefined;
    if (opensAt === closesAt) return dictionary.allDay;
    return closesAt < opensAt ? dictionary.untilNextDay : undefined;
  };

  return (
    <>
      <Hint>{dictionary.scheduleHint}</Hint>

      {WEEKDAYS.map((weekday, index) => (
        <Field
          key={weekday}
          label={dictionary.weekdays[weekday]}
          htmlFor={`business-${weekday}-opensAt`}
          hint={dayHint(schedule[index])}
        >
          <div className="time-range">
            {DAY_FIELDS.map((name) => (
              <form.Field key={name} name={`schedule[${index}].${name}`}>
                {(field) => (
                  <DateTimeInput
                    id={`business-${weekday}-${name}`}
                    timeOnly
                    value={field.state.value}
                    invalid={field.state.meta.errors.length > 0}
                    onChange={(value) => field.handleChange(value)}
                  />
                )}
              </form.Field>
            ))}
          </div>
        </Field>
      ))}

      <FormActions>
        <Button onClick={() => form.setFieldValue("schedule", ([monday]) => WEEKDAYS.map(() => monday))}>
          {dictionary.copyMonday}
        </Button>
      </FormActions>
    </>
  );
};

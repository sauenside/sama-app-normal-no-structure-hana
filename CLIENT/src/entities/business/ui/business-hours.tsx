import type { Dictionary } from "@/shared/config/dictionary";
import { formatText } from "@/shared/lib/formatters";
import { Collapse } from "@/shared/ui/controls/collapse";
import { Facts } from "@/shared/ui/primitives/facts";
import { Hint } from "@/shared/ui/primitives/hint";
import { scheduleFacts, todayLabel } from "../model/business-facts";
import type { Business } from "../model/business.schema";
import "./business-hours.css";

type BusinessHoursProps = {
  business: Business;
  dictionary: Dictionary;
  timeZone: string;
};

// Часы на сегодня крупно, вся неделя раскрывается
export const BusinessHours = ({ business, dictionary, timeZone }: BusinessHoursProps) =>
  business.schedule.length > 0 && (
    <>
      <div className="business-hours">
        <Hint>{dictionary.today}</Hint>
        <div className="business-hours-value">{formatText(todayLabel(business, dictionary, timeZone))}</div>
      </div>
      <Collapse title={dictionary.wholeWeek}>
        <Facts facts={scheduleFacts(business, dictionary, timeZone)} />
      </Collapse>
    </>
  );

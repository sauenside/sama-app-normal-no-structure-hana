import type { Dictionary } from "@/shared/config/dictionary";
import { ActionLinks } from "@/shared/ui/controls/action-links";
import { Collapse } from "@/shared/ui/controls/collapse";
import { InfoRows } from "@/shared/ui/primitives/info-rows";
import { businessLinks } from "../model/business-links";
import { addressRows, contactRows } from "../model/business-rows";
import type { Business } from "../model/business.schema";
import { BusinessCover } from "./business-cover";
import { BusinessHours } from "./business-hours";
import "./business-card.css";

type BusinessCardProps = {
  business: Business;
  // Номер цвета, если фото нет
  tone: number;
  dictionary: Dictionary;
  timeZone: string;
};

// Другой филиал коротко: название и адрес, связь, часы и контакты раскрываются.
// Несколько штук кладут в блок с классом business-cards
export const BusinessCard = ({ business, tone, dictionary, timeZone }: BusinessCardProps) => {
  const links = businessLinks(business, dictionary);
  const address = addressRows(business, dictionary);
  const contacts = contactRows(business, dictionary);
  const hasDetails = links.length > 0 || contacts.length > 0 || business.schedule.length > 0;

  return (
    <div className="business-card">
      <BusinessCover business={business} dictionary={dictionary} tone={tone} />
      <div className="business-card-content">
        {address.length > 0 && <InfoRows rows={address} />}
        {hasDetails && (
          <Collapse title={dictionary.details}>
            {links.length > 0 && <ActionLinks links={links} />}
            <BusinessHours business={business} dictionary={dictionary} timeZone={timeZone} />
            {contacts.length > 0 && <InfoRows rows={contacts} />}
          </Collapse>
        )}
      </div>
    </div>
  );
};

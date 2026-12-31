import {
  addressRows,
  BusinessCard,
  BusinessCover,
  BusinessHours,
  businessLinks,
  contactRows,
  getBusinesses,
  toBusinessData,
  wifiRows,
} from "@/entities/business";
import { getPageContext } from "@/entities/settings/server";
import { getPageMetadata } from "@/features/page-metadata";
import { ROUTES } from "@/shared/config/routes";
import { getDictionary } from "@/shared/i18n";
import { ActionLinks } from "@/shared/ui/controls/action-links";
import { CopyButton } from "@/shared/ui/controls/copy-button";
import { InfoRows } from "@/shared/ui/primitives/info-rows";
import { JsonLd } from "@/shared/ui/primitives/json-ld";
import { Panel } from "@/shared/ui/primitives/panel";
import { Prose } from "@/shared/ui/primitives/prose";
import { EmptyPage } from "@/shared/ui/templates/empty-page";
import { Page, PageHeader, PageSection } from "@/shared/ui/templates/page";

export const generateAboutMetadata = async () =>
  getPageMetadata({ path: ROUTES.about, title: (await getDictionary()).about });

// Филиал этого сайта целиком, остальные коротко
export const AboutRoute = async () => {
  const { locale, dictionary, timeZone } = await getPageContext();
  const businesses = await getBusinesses(locale);
  const business = businesses.find(({ isDefault }) => isDefault);
  const others = businesses.filter(({ isDefault }) => !isDefault);

  // Админ ещё не завёл филиал
  if (!business) {
    return (
      <Page>
        <PageHeader title={dictionary.about} />
        <EmptyPage title={dictionary.aboutEmpty} />
      </Page>
    );
  }

  const { description, schedule, wifi } = business;
  const links = businessLinks(business, dictionary);
  const contacts = [...addressRows(business, dictionary), ...contactRows(business, dictionary)];

  return (
    <Page>
      <JsonLd data={toBusinessData(business)} />
      <PageHeader title={dictionary.about} />
      <BusinessCover business={business} dictionary={dictionary} tone={0} isMain />
      {description && <Prose>{description}</Prose>}
      {links.length > 0 && <ActionLinks links={links} />}
      <div className="panels is-raised">
        {schedule.length > 0 && (
          <Panel title={dictionary.schedule}>
            <BusinessHours business={business} dictionary={dictionary} timeZone={timeZone} />
          </Panel>
        )}
        {contacts.length > 0 && (
          <Panel title={dictionary.contacts} isTall>
            <InfoRows rows={contacts} />
          </Panel>
        )}
        {wifi && (
          <Panel title={dictionary.wifi}>
            <InfoRows rows={wifiRows(wifi, dictionary)} />
            {wifi.password && <CopyButton value={wifi.password}>{dictionary.copyPassword}</CopyButton>}
          </Panel>
        )}
      </div>
      {others.length > 0 && (
        <PageSection title={dictionary.otherBusinesses}>
          <div className="business-cards">
            {others.map((other, index) => (
              <BusinessCard
                key={other.id}
                business={other}
                // Первый цвет занят самим филиалом сайта
                tone={index + 1}
                dictionary={dictionary}
                timeZone={timeZone}
              />
            ))}
          </div>
        </PageSection>
      )}
    </Page>
  );
};

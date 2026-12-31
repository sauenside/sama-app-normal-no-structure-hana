import { Phone, UserRound } from "lucide-react";
import { notFound } from "next/navigation";
import { getPageContext } from "@/entities/settings/server";
import { getVacancy, salaryLabel } from "@/entities/vacancy";
import { getPageMetadata } from "@/features/page-metadata";
import { ICON_SIZE } from "@/shared/config/icon";
import { ROUTES } from "@/shared/config/routes";
import { getLocale } from "@/shared/i18n";
import { fillText, formatText } from "@/shared/lib/formatters";
import { toCallUrl, toWhatsappUrl } from "@/shared/lib/phone";
import { PrimaryButton } from "@/shared/ui/controls/primary-button";
import { WhatsappLogo } from "@/shared/ui/icons";
import { InfoRows } from "@/shared/ui/primitives/info-rows";
import { Panel } from "@/shared/ui/primitives/panel";
import { Prose } from "@/shared/ui/primitives/prose";
import { Split } from "@/shared/ui/primitives/split";
import { Tag } from "@/shared/ui/primitives/tag";
import { Page, PageActions, PageContent, PageHeader, PageLead, PageTitle } from "@/shared/ui/templates/page";

type VacancyRouteProps = { params: Promise<{ slug: string }> };

const loadVacancy = async (params: VacancyRouteProps["params"]) => {
  const vacancy = await getVacancy(decodeURIComponent((await params).slug), await getLocale());
  return vacancy ?? notFound();
};

export const generateVacancyMetadata = async ({ params }: VacancyRouteProps) => {
  const { slug, name, description } = await loadVacancy(params);
  return getPageMetadata({ path: ROUTES.vacancy(slug), title: name, description });
};

export const VacancyRoute = async ({ params }: VacancyRouteProps) => {
  const [vacancy, { dictionary, currency }] = await Promise.all([loadVacancy(params), getPageContext()]);
  const { name, description, employmentType, contactName, phone } = vacancy;
  const greeting = formatText(fillText(dictionary.vacancyGreeting, { name }));

  return (
    <Page>
      <PageHeader title={dictionary.vacancies} />
      <Split>
        <PageContent>
          <PageTitle>{name}</PageTitle>
          <PageLead>{salaryLabel(vacancy, dictionary, currency)}</PageLead>
          <Tag>{dictionary.employmentTypes[employmentType]}</Tag>
          {description && <Prose>{description}</Prose>}
        </PageContent>
        <Panel title={dictionary.contacts}>
          <InfoRows
            rows={[
              ...(contactName ? [{ id: "contact", icon: UserRound, name: dictionary.contactName, value: contactName }] : []),
              { id: "phone", icon: Phone, name: dictionary.phone, value: phone, href: toCallUrl(phone) },
            ]}
          />
          <PageActions>
            <PrimaryButton href={toCallUrl(phone)} icon={<Phone size={ICON_SIZE.large} />}>
              {dictionary.call}
            </PrimaryButton>
            <PrimaryButton
              href={toWhatsappUrl(phone, greeting)}
              target="_blank"
              icon={<WhatsappLogo size={ICON_SIZE.large} />}
            >
              {dictionary.write}
            </PrimaryButton>
          </PageActions>
        </Panel>
      </Split>
    </Page>
  );
};

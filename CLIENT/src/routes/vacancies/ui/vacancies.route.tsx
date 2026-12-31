import { getPageContext } from "@/entities/settings/server";
import { getVacancies, VacancyCard } from "@/entities/vacancy";
import { getPageMetadata } from "@/features/page-metadata";
import { ROUTES } from "@/shared/config/routes";
import { getDictionary } from "@/shared/i18n";
import { EmptyPage } from "@/shared/ui/templates/empty-page";
import { Page, PageContent, PageHeader } from "@/shared/ui/templates/page";

export const generateVacanciesMetadata = async () =>
  getPageMetadata({ path: ROUTES.vacancies, title: (await getDictionary()).vacancies });

export const VacanciesRoute = async () => {
  const { locale, dictionary, currency, toPath } = await getPageContext();
  const vacancies = await getVacancies(locale);

  return (
    <Page>
      <PageHeader title={dictionary.vacancies} />
      {vacancies.length === 0 && <EmptyPage title={dictionary.vacanciesEmpty} />}
      <PageContent>
        {vacancies.map((vacancy) => (
          <VacancyCard
            key={vacancy.id}
            href={toPath(ROUTES.vacancy(vacancy.slug))}
            vacancy={vacancy}
            dictionary={dictionary}
            currency={currency}
          />
        ))}
      </PageContent>
    </Page>
  );
};

"use client";

import { useRouter } from "next/navigation";
import { VacancyActionsMenu } from "@/features/vacancy-bulk-actions";
import { CreateVacancyButton } from "@/features/vacancy-form";
import { ROUTES } from "@/shared/config/routes";
import { ResourcePage, ResourcePageActions } from "@/shared/ui/templates/resource-page";
import { VacancyMetrics } from "@/widgets/vacancy-metrics";
import { VacancyTable } from "@/widgets/vacancy-table";
import { VacancyToolbar } from "@/widgets/vacancy-toolbar";

export const VacanciesRoute = () => {
  const router = useRouter();

  return (
    <ResourcePage
      actions={
        <ResourcePageActions>
          <CreateVacancyButton />
          <VacancyActionsMenu onEdit={(id) => router.push(ROUTES.vacancy(id))} />
        </ResourcePageActions>
      }
      metrics={<VacancyMetrics />}
      toolbar={<VacancyToolbar />}
      table={<VacancyTable />}
    />
  );
};

"use client";

import { useRouter } from "next/navigation";
import { ComponentActionsMenu } from "@/features/component-bulk-actions";
import { CreateComponentButton } from "@/features/component-form";
import { ROUTES } from "@/shared/config/routes";
import { ResourcePage, ResourcePageActions } from "@/shared/ui/templates/resource-page";
import { ComponentMetrics } from "@/widgets/component-metrics";
import { ComponentTable } from "@/widgets/component-table";
import { ComponentToolbar } from "@/widgets/component-toolbar";

export const ComponentsRoute = () => {
  const router = useRouter();

  return (
    <ResourcePage
      actions={
        <ResourcePageActions>
          <CreateComponentButton />
          <ComponentActionsMenu onEdit={(id) => router.push(ROUTES.component(id))} />
        </ResourcePageActions>
      }
      metrics={<ComponentMetrics />}
      toolbar={<ComponentToolbar />}
      table={<ComponentTable />}
    />
  );
};

"use client";

import { useRouter } from "next/navigation";
import { ModifierActionsMenu } from "@/features/modifier-bulk-actions";
import { CreateModifierButton } from "@/features/modifier-form";
import { ROUTES } from "@/shared/config/routes";
import { ResourcePage, ResourcePageActions } from "@/shared/ui/templates/resource-page";
import { ModifierMetrics } from "@/widgets/modifier-metrics";
import { ModifierTable } from "@/widgets/modifier-table";
import { ModifierToolbar } from "@/widgets/modifier-toolbar";

export const ModifiersRoute = () => {
  const router = useRouter();

  return (
    <ResourcePage
      actions={
        <ResourcePageActions>
          <CreateModifierButton />
          <ModifierActionsMenu onEdit={(id) => router.push(ROUTES.modifier(id))} />
        </ResourcePageActions>
      }
      metrics={<ModifierMetrics />}
      toolbar={<ModifierToolbar />}
      table={<ModifierTable />}
    />
  );
};

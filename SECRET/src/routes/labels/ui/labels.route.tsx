"use client";

import { useRouter } from "next/navigation";
import { LabelActionsMenu } from "@/features/label-bulk-actions";
import { CreateLabelButton } from "@/features/label-form";
import { ROUTES } from "@/shared/config/routes";
import { ResourcePage, ResourcePageActions } from "@/shared/ui/templates/resource-page";
import { LabelMetrics } from "@/widgets/label-metrics";
import { LabelTable } from "@/widgets/label-table";
import { LabelToolbar } from "@/widgets/label-toolbar";

export const LabelsRoute = () => {
  const router = useRouter();

  return (
    <ResourcePage
      actions={
        <ResourcePageActions>
          <CreateLabelButton />
          <LabelActionsMenu onEdit={(id) => router.push(ROUTES.label(id))} />
        </ResourcePageActions>
      }
      metrics={<LabelMetrics />}
      toolbar={<LabelToolbar />}
      table={<LabelTable />}
    />
  );
};

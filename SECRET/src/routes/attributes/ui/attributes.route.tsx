"use client";

import { useRouter } from "next/navigation";
import { AttributeActionsMenu } from "@/features/attribute-bulk-actions";
import { CreateAttributeButton } from "@/features/attribute-form";
import { ROUTES } from "@/shared/config/routes";
import { ResourcePage, ResourcePageActions } from "@/shared/ui/templates/resource-page";
import { AttributeMetrics } from "@/widgets/attribute-metrics";
import { AttributeTable } from "@/widgets/attribute-table";
import { AttributeToolbar } from "@/widgets/attribute-toolbar";

export const AttributesRoute = () => {
  const router = useRouter();

  return (
    <ResourcePage
      actions={
        <ResourcePageActions>
          <CreateAttributeButton />
          <AttributeActionsMenu onEdit={(id) => router.push(ROUTES.attribute(id))} />
        </ResourcePageActions>
      }
      metrics={<AttributeMetrics />}
      toolbar={<AttributeToolbar />}
      table={<AttributeTable />}
    />
  );
};

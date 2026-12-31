"use client";

import { useRouter } from "next/navigation";
import { BusinessActionsMenu } from "@/features/business-bulk-actions";
import { CreateBusinessButton } from "@/features/business-form";
import { ROUTES } from "@/shared/config/routes";
import { ResourcePage, ResourcePageActions } from "@/shared/ui/templates/resource-page";
import { BusinessTable } from "@/widgets/business-table";

export const BusinessesRoute = () => {
  const router = useRouter();

  return (
    <ResourcePage
      actions={
        <ResourcePageActions>
          <CreateBusinessButton />
          <BusinessActionsMenu onEdit={(id) => router.push(ROUTES.business(id))} />
        </ResourcePageActions>
      }
      table={<BusinessTable />}
    />
  );
};

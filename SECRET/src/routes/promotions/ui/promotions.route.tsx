"use client";

import { useRouter } from "next/navigation";
import { PromotionActionsMenu } from "@/features/promotion-bulk-actions";
import { CreatePromotionButton } from "@/features/promotion-form";
import { ROUTES } from "@/shared/config/routes";
import { ResourcePage, ResourcePageActions } from "@/shared/ui/templates/resource-page";
import { PromotionMetrics } from "@/widgets/promotion-metrics";
import { PromotionTable } from "@/widgets/promotion-table";
import { PromotionToolbar } from "@/widgets/promotion-toolbar";

export const PromotionsRoute = () => {
  const router = useRouter();

  return (
    <ResourcePage
      actions={
        <ResourcePageActions>
          <CreatePromotionButton />
          <PromotionActionsMenu onEdit={(id) => router.push(ROUTES.promotion(id))} />
        </ResourcePageActions>
      }
      metrics={<PromotionMetrics />}
      toolbar={<PromotionToolbar />}
      table={<PromotionTable />}
    />
  );
};

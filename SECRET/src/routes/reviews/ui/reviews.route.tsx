"use client";

import { useRouter } from "next/navigation";
import { ReviewActionsMenu } from "@/features/review-bulk-actions";
import { ROUTES } from "@/shared/config/routes";
import { ResourcePage, ResourcePageActions } from "@/shared/ui/templates/resource-page";
import { ReviewMetrics } from "@/widgets/review-metrics";
import { ReviewTable } from "@/widgets/review-table";
import { ReviewToolbar } from "@/widgets/review-toolbar";

// Кнопки «создать» нет: отзывы пишут покупатели на сайте
export const ReviewsRoute = () => {
  const router = useRouter();

  return (
    <ResourcePage
      actions={
        <ResourcePageActions>
          <ReviewActionsMenu onEdit={(id) => router.push(ROUTES.review(id))} />
        </ResourcePageActions>
      }
      metrics={<ReviewMetrics />}
      toolbar={<ReviewToolbar />}
      table={<ReviewTable />}
    />
  );
};

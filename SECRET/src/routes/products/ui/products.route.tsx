"use client";

import { useRouter } from "next/navigation";
import { ProductActionsMenu } from "@/features/product-bulk-actions";
import { CreateProductButton } from "@/features/product-form";
import { ROUTES } from "@/shared/config/routes";
import { ResourcePage, ResourcePageActions } from "@/shared/ui/templates/resource-page";
import { ProductMetrics } from "@/widgets/product-metrics";
import { ProductTable } from "@/widgets/product-table";
import { ProductToolbar } from "@/widgets/product-toolbar";

export const ProductsRoute = () => {
  const router = useRouter();

  return (
    <ResourcePage
      actions={
        <ResourcePageActions>
          <CreateProductButton />
          <ProductActionsMenu onEdit={(id) => router.push(ROUTES.product(id))} />
        </ResourcePageActions>
      }
      metrics={<ProductMetrics />}
      toolbar={<ProductToolbar />}
      table={<ProductTable />}
    />
  );
};

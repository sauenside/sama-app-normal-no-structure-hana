"use client";

import { useRouter } from "next/navigation";
import { CategoryActionsMenu } from "@/features/category-bulk-actions";
import { CreateCategoryButton } from "@/features/category-form";
import { ROUTES } from "@/shared/config/routes";
import { ResourcePage, ResourcePageActions } from "@/shared/ui/templates/resource-page";
import { CategoryMetrics } from "@/widgets/category-metrics";
import { CategoryTable } from "@/widgets/category-table";
import { CategoryToolbar } from "@/widgets/category-toolbar";

// Страница только раскладывает блоки по местам каркаса и связывает фичи, которые не знают друг о друге.
// Порядок блоков задаёт ResourcePage — общий для всех страниц
export const CategoriesRoute = () => {
  const router = useRouter();

  return (
    <ResourcePage
      actions={
        <ResourcePageActions>
          <CreateCategoryButton />
          <CategoryActionsMenu
            onEdit={(id) => router.push(ROUTES.category(id))}
            onAddChild={(parentId) => router.push(ROUTES.categoryNew(parentId))}
          />
        </ResourcePageActions>
      }
      metrics={<CategoryMetrics />}
      toolbar={<CategoryToolbar />}
      table={<CategoryTable />}
    />
  );
};

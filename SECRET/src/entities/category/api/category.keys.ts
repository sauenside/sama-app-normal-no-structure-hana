import { createQueryKeys } from "@/shared/api/factories";
import type { CategoryListQuery } from "./category.api";

export const categoryKeys = createQueryKeys<CategoryListQuery>("categories");

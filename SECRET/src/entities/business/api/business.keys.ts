import { createQueryKeys } from "@/shared/api/factories";

// Филиалов немного: у списка нет ни фильтров, ни сортировки
export const businessKeys = createQueryKeys<null>("business");

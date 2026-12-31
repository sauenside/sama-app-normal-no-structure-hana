import { createResourceHooks } from "@/shared/api/factories";
import { businessApi } from "./business.api";
import { businessKeys } from "./business.keys";

// Наибольшая страница API: филиалы нужны сразу все, среди них ищется филиал по умолчанию
const PAGE_SIZE = 100;

export const businessHooks = createResourceHooks({
  keys: businessKeys,
  api: businessApi,
  toParams: (_query: null, cursor) => ({ cursor, limit: PAGE_SIZE }),
});

export const useBusinessList = () => businessHooks.useList(null);

export const useBusiness = businessHooks.useDetail;

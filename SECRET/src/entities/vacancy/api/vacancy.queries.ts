import { useQuery } from "@tanstack/react-query";
import { createResourceHooks } from "@/shared/api/factories";
import { vacancyApi, type VacancyListQuery } from "./vacancy.api";
import { vacancyKeys } from "./vacancy.keys";

const PAGE_SIZE = 20;

export const vacancyHooks = createResourceHooks({
  keys: vacancyKeys,
  api: vacancyApi,
  toParams: (query: VacancyListQuery, cursor) => ({ ...query, cursor, limit: PAGE_SIZE }),
});

export const useVacancyList = vacancyHooks.useList;

export const useVacancy = vacancyHooks.useDetail;

export const useVacancyMetrics = () =>
  useQuery({
    queryKey: vacancyKeys.extra("metrics"),
    queryFn: vacancyApi.metrics,
  });

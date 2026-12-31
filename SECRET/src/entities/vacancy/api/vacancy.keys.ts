import { createQueryKeys } from "@/shared/api/factories";
import type { VacancyListQuery } from "./vacancy.api";

export const vacancyKeys = createQueryKeys<VacancyListQuery>("vacancies");

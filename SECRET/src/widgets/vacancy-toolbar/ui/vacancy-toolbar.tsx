import { VacancyFilterMenu, VacancySearch } from "@/features/vacancy-filter";
import { VacancySortMenu } from "@/features/vacancy-sort";
import { ResourcePageToolbar } from "@/shared/ui/templates/resource-page";
import { FilterChips } from "./filter-chips";

export const VacancyToolbar = () => (
  <ResourcePageToolbar
    sort={<VacancySortMenu />}
    search={<VacancySearch />}
    filter={<VacancyFilterMenu />}
    chips={<FilterChips />}
  />
);

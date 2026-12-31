"use client";

import { Briefcase } from "lucide-react";
import { useVacancyMetrics, vacancyDictionary } from "@/entities/vacancy";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { SlotGroup, useMetricSlots } from "@/shared/ui/primitives/slot-number";
import { DisplayMetrics, Metric, ResourcePageMetrics } from "@/shared/ui/templates/resource-page";

export const VacancyMetrics = () => {
  const dictionary = useDictionary(vacancyDictionary);
  const { loading, slot } = useMetricSlots(useVacancyMetrics());

  return (
    <ResourcePageMetrics>
      <SlotGroup scope="vacancies" loading={loading}>
        <Metric
          icon={<Briefcase size={ICON_SIZE.medium} />}
          label={dictionary.total}
          value={slot("total", (metrics) => metrics.total)}
        />
        <DisplayMetrics renderValue={(status) => slot(`status.${status}`, (metrics) => metrics.status[status])} />
      </SlotGroup>
    </ResourcePageMetrics>
  );
};

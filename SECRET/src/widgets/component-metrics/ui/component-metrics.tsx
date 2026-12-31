"use client";

import { Puzzle, TriangleAlert } from "lucide-react";
import { componentDictionary, useComponentMetrics } from "@/entities/component";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { SlotGroup, useMetricSlots } from "@/shared/ui/primitives/slot-number";
import { DisplayMetrics, Metric, ResourcePageMetrics } from "@/shared/ui/templates/resource-page";

export const ComponentMetrics = () => {
  const dictionary = useDictionary(componentDictionary);
  const { loading, slot } = useMetricSlots(useComponentMetrics());

  return (
    <ResourcePageMetrics>
      <SlotGroup scope="components" loading={loading}>
        <Metric
          icon={<Puzzle size={ICON_SIZE.medium} />}
          label={dictionary.total}
          value={slot("total", (metrics) => metrics.total)}
        />
        <DisplayMetrics renderValue={(status) => slot(`status.${status}`, (metrics) => metrics.status[status])} />
        <Metric
          icon={<TriangleAlert size={ICON_SIZE.medium} />}
          label={dictionary.allergensTotal}
          value={slot("allergens", (metrics) => metrics.allergens)}
        />
      </SlotGroup>
    </ResourcePageMetrics>
  );
};

"use client";

import { SlidersHorizontal, Tags } from "lucide-react";
import { attributeDictionary, useAttributeMetrics } from "@/entities/attribute";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { SlotGroup, useMetricSlots } from "@/shared/ui/primitives/slot-number";
import { DisplayMetrics, Metric, ResourcePageMetrics } from "@/shared/ui/templates/resource-page";

export const AttributeMetrics = () => {
  const dictionary = useDictionary(attributeDictionary);
  const { loading, slot } = useMetricSlots(useAttributeMetrics());

  return (
    <ResourcePageMetrics>
      <SlotGroup scope="attributes" loading={loading}>
        <Metric
          icon={<Tags size={ICON_SIZE.medium} />}
          label={dictionary.total}
          value={slot("total", (metrics) => metrics.total)}
        />
        <DisplayMetrics renderValue={(status) => slot(`status.${status}`, (metrics) => metrics.status[status])} />
        <Metric
          icon={<SlidersHorizontal size={ICON_SIZE.medium} />}
          label={dictionary.filter.filterableTotal}
          value={slot("filterable", (metrics) => metrics.filterable)}
        />
      </SlotGroup>
    </ResourcePageMetrics>
  );
};

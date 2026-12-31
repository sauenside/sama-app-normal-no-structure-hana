"use client";

import { BadgeCheck } from "lucide-react";
import { labelDictionary, useLabelMetrics } from "@/entities/label";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { SlotGroup, useMetricSlots } from "@/shared/ui/primitives/slot-number";
import { DisplayMetrics, Metric, ResourcePageMetrics } from "@/shared/ui/templates/resource-page";

export const LabelMetrics = () => {
  const dictionary = useDictionary(labelDictionary);
  const { loading, slot } = useMetricSlots(useLabelMetrics());

  return (
    <ResourcePageMetrics>
      <SlotGroup scope="labels" loading={loading}>
        <Metric
          icon={<BadgeCheck size={ICON_SIZE.medium} />}
          label={dictionary.total}
          value={slot("total", (metrics) => metrics.total)}
        />
        <DisplayMetrics renderValue={(status) => slot(`status.${status}`, (metrics) => metrics.status[status])} />
      </SlotGroup>
    </ResourcePageMetrics>
  );
};

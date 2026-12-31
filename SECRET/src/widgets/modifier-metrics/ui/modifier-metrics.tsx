"use client";

import { CircleDashed, CircleDot, ListPlus } from "lucide-react";
import { modifierDictionary, useModifierMetrics } from "@/entities/modifier";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { SlotGroup, useMetricSlots } from "@/shared/ui/primitives/slot-number";
import { Metric, ResourcePageMetrics, VisibilityMetrics } from "@/shared/ui/templates/resource-page";

export const ModifierMetrics = () => {
  const dictionary = useDictionary(modifierDictionary);
  const { loading, slot } = useMetricSlots(useModifierMetrics());

  return (
    <ResourcePageMetrics>
      <SlotGroup scope="modifiers" loading={loading}>
        <Metric
          icon={<ListPlus size={ICON_SIZE.medium} />}
          label={dictionary.total}
          value={slot("total", (metrics) => metrics.total)}
        />
        <VisibilityMetrics
          renderValue={(status) => slot(`status.${status}`, (metrics) => metrics.status[status])}
        />
        <Metric
          icon={<CircleDot size={ICON_SIZE.medium} />}
          label={dictionary.requiredTotal}
          value={slot("selection.required", (metrics) => metrics.selection.required)}
        />
        <Metric
          icon={<CircleDashed size={ICON_SIZE.medium} />}
          label={dictionary.optionalTotal}
          value={slot("selection.optional", (metrics) => metrics.selection.optional)}
        />
      </SlotGroup>
    </ResourcePageMetrics>
  );
};

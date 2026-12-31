"use client";

import type { ReactNode } from "react";
import { CalendarCheck, CalendarClock, CalendarDays, Percent } from "lucide-react";
import { PROMOTION_PHASES, promotionDictionary, usePromotionMetrics } from "@/entities/promotion";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { SlotGroup, useMetricSlots } from "@/shared/ui/primitives/slot-number";
import { Metric, ResourcePageMetrics, VisibilityMetrics } from "@/shared/ui/templates/resource-page";

const PHASE_ICON: Record<(typeof PROMOTION_PHASES)[number], ReactNode> = {
  scheduled: <CalendarClock size={ICON_SIZE.medium} />,
  running: <CalendarDays size={ICON_SIZE.medium} />,
  ended: <CalendarCheck size={ICON_SIZE.medium} />,
};

export const PromotionMetrics = () => {
  const dictionary = useDictionary(promotionDictionary);
  const { loading, slot } = useMetricSlots(usePromotionMetrics());

  return (
    <ResourcePageMetrics>
      <SlotGroup scope="promotions" loading={loading}>
        <Metric
          icon={<Percent size={ICON_SIZE.medium} />}
          label={dictionary.total}
          value={slot("total", (metrics) => metrics.total)}
        />
        <VisibilityMetrics
          renderValue={(status) => slot(`status.${status}`, (metrics) => metrics.status[status])}
        />
        {PROMOTION_PHASES.map((phase) => (
          <Metric
            key={phase}
            icon={PHASE_ICON[phase]}
            label={dictionary.phases[phase]}
            value={slot(`phase.${phase}`, (metrics) => metrics.phase[phase])}
          />
        ))}
      </SlotGroup>
    </ResourcePageMetrics>
  );
};

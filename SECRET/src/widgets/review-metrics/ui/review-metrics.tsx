"use client";

import { MessageSquare, Star } from "lucide-react";
import { ReviewDot, reviewDictionary, useReviewMetrics } from "@/entities/review";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary, useLocale } from "@/shared/i18n";
import { formatNumber } from "@/shared/lib/formatters";
import { SlotGroup, useMetricSlots } from "@/shared/ui/primitives/slot-number";
import { Metric, ResourcePageMetrics } from "@/shared/ui/templates/resource-page";

const COUNTS = [
  { key: "new", status: "NEW" },
  { key: "published", status: "PUBLISHED" },
  { key: "hidden", status: "HIDDEN" },
  { key: "resolved", status: "RESOLVED" },
] as const;

export const ReviewMetrics = () => {
  const locale = useLocale();
  const dictionary = useDictionary(reviewDictionary);
  const query = useReviewMetrics();
  const { loading, slot } = useMetricSlots(query);
  const averageRating = query.data?.averageRating;

  return (
    <ResourcePageMetrics>
      <SlotGroup scope="reviews" loading={loading}>
        <Metric
          icon={<MessageSquare size={ICON_SIZE.medium} />}
          label={dictionary.total}
          value={slot("total", (metrics) => metrics.total)}
        />
        {COUNTS.map(({ key, status }) => (
          <Metric
            key={key}
            icon={<ReviewDot status={status} />}
            label={dictionary.statuses[status]}
            value={slot(`status.${key}`, (metrics) => metrics.status[key])}
          />
        ))}
        {/* Дробное число барабаны не показывают, поэтому обычный текст */}
        <Metric
          icon={<Star size={ICON_SIZE.medium} />}
          label={dictionary.averageRating}
          value={averageRating ? formatNumber(averageRating, locale) : "—"}
        />
      </SlotGroup>
    </ResourcePageMetrics>
  );
};

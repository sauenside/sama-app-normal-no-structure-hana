"use client";

import { Package, Tag } from "lucide-react";
import { productDictionary, useProductMetrics } from "@/entities/product";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { SlotGroup, useMetricSlots } from "@/shared/ui/primitives/slot-number";
import { Metric, ResourcePageMetrics, VisibilityMetrics } from "@/shared/ui/templates/resource-page";

export const ProductMetrics = () => {
  const dictionary = useDictionary(productDictionary);
  const { loading, slot } = useMetricSlots(useProductMetrics());

  return (
    <ResourcePageMetrics>
      <SlotGroup scope="products" loading={loading}>
        <Metric
          icon={<Package size={ICON_SIZE.medium} />}
          label={dictionary.total}
          value={slot("total", (metrics) => metrics.total)}
        />
        <VisibilityMetrics
          labels={dictionary.statuses}
          renderValue={(status) => slot(`status.${status}`, (metrics) => metrics.status[status])}
        />
        <Metric
          icon={<Tag size={ICON_SIZE.medium} />}
          label={dictionary.priceOnRequest}
          value={slot("withoutPrice", (metrics) => metrics.withoutPrice)}
        />
      </SlotGroup>
    </ResourcePageMetrics>
  );
};

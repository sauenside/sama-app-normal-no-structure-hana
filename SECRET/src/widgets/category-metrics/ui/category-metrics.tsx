"use client";

import { FolderTree, GitBranch, Image as ImageIcon, Tags } from "lucide-react";
import { categoryDictionary, useCategoryMetrics } from "@/entities/category";
import { commonDictionary } from "@/shared/config/dictionary";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { SlotGroup, useMetricSlots } from "@/shared/ui/primitives/slot-number";
import {
  Metric,
  ResourcePageMetrics,
  VisibilityMetrics,
} from "@/shared/ui/templates/resource-page";

export const CategoryMetrics = () => {
  const dictionary = useDictionary(categoryDictionary);
  const common = useDictionary(commonDictionary);
  const { loading, slot } = useMetricSlots(useCategoryMetrics());

  return (
    <ResourcePageMetrics>
      <SlotGroup scope="categories" loading={loading}>
        <Metric
          icon={<Tags size={ICON_SIZE.medium} />}
          label={dictionary.total}
          value={slot("total", (metrics) => metrics.total)}
        />
        <Metric
          icon={<GitBranch size={ICON_SIZE.medium} />}
          label={dictionary.rootsTotal}
          value={slot("roots", (metrics) => metrics.roots)}
        />
        <VisibilityMetrics
          renderValue={(status) =>
            slot(`status.${status}`, (metrics) => metrics.status[status])
          }
        />
        <Metric
          icon="😀"
          label={common.fields.emoji}
          value={slot("media.emoji", (metrics) => metrics.media.emoji)}
        />
        <Metric
          icon={<ImageIcon size={ICON_SIZE.medium} />}
          label={common.fields.picture}
          value={slot("media.picture", (metrics) => metrics.media.picture)}
        />
        <Metric
          icon={<FolderTree size={ICON_SIZE.medium} />}
          label={dictionary.filter.noMedia}
          value={slot("media.none", (metrics) => metrics.media.none)}
        />
      </SlotGroup>
    </ResourcePageMetrics>
  );
};

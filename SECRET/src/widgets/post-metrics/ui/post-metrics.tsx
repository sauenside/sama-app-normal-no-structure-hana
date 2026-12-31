"use client";

import type { ReactNode } from "react";
import { Newspaper, QrCode, Rss } from "lucide-react";
import { POST_PLACES, postDictionary, usePostMetrics } from "@/entities/post";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { SlotGroup, useMetricSlots } from "@/shared/ui/primitives/slot-number";
import { DisplayMetrics, Metric, ResourcePageMetrics } from "@/shared/ui/templates/resource-page";

const PLACE_ICON: Record<(typeof POST_PLACES)[number], ReactNode> = {
  listed: <Rss size={ICON_SIZE.medium} />,
  unlisted: <QrCode size={ICON_SIZE.medium} />,
};

export const PostMetrics = () => {
  const dictionary = useDictionary(postDictionary);
  const { loading, slot } = useMetricSlots(usePostMetrics());

  return (
    <ResourcePageMetrics>
      <SlotGroup scope="posts" loading={loading}>
        <Metric
          icon={<Newspaper size={ICON_SIZE.medium} />}
          label={dictionary.total}
          value={slot("total", (metrics) => metrics.total)}
        />
        <DisplayMetrics renderValue={(status) => slot(`status.${status}`, (metrics) => metrics.status[status])} />
        {POST_PLACES.map((place) => (
          <Metric
            key={place}
            icon={PLACE_ICON[place]}
            label={dictionary.places[place]}
            value={slot(`place.${place}`, (metrics) => metrics.place[place])}
          />
        ))}
      </SlotGroup>
    </ResourcePageMetrics>
  );
};

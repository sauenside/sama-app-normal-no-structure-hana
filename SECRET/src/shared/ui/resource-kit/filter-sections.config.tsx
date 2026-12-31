import type { ReactNode } from "react";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import type { FiltersValue } from "@/shared/lib/stores";
import {
  DISPLAY_STATUSES,
  VISIBILITY_STATUSES,
  type DisplayStatusValue,
  type VisibilityLabels,
  type VisibilityStatus,
} from "@/shared/lib/visibility";
import { DisplayDot, VisibilityDot } from "../primitives/visibility-status";

export type FilterOption<V extends string = string> = {
  value: V;
  label: string;
  icon?: ReactNode;
};

type SectionFor<F extends FiltersValue, K extends keyof F & string> = {
  key: K;
  title: string;
  options: FilterOption<F[K] & string>[];
  // Варианты после этого индекса уходят в прокручиваемый участок
  scrollAfter?: number;
};

// Раздел меню фильтров и чип активного фильтра строятся из одного описания
export type FilterSectionConfig<F extends FiltersValue> = {
  [K in Exclude<keyof F, "search"> & string]: SectionFor<F, K>;
}[Exclude<keyof F, "search"> & string];

// Разделы — хук, а не массив: подписи на языке панели, а варианты могут приходить с сервера,
// например список корневых категорий
export type UseFilterSections<F extends FiltersValue> = () => FilterSectionConfig<F>[];

// Раздел «Статус»; свои подписи есть, например, у продукта: «в наличии»
export const useVisibilityFilterOptions = (labels?: VisibilityLabels): FilterOption<"all" | VisibilityStatus>[] => {
  const common = useDictionary(commonDictionary);

  return [
    { value: "all", label: common.all },
    ...VISIBILITY_STATUSES.map((status) => ({
      value: status,
      label: (labels ?? common.visibility)[status],
      icon: <VisibilityDot status={status} />,
    })),
  ];
};

// То же для ресурсов, которые можно только показать или скрыть
export const useDisplayFilterOptions = (): FilterOption<"all" | DisplayStatusValue>[] => {
  const common = useDictionary(commonDictionary);

  return [
    { value: "all", label: common.all },
    ...DISPLAY_STATUSES.map((status) => ({
      value: status,
      label: common.display[status],
      icon: <DisplayDot status={status} />,
    })),
  ];
};

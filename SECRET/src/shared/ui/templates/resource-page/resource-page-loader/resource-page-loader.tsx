"use client";

import { commonDictionary } from "@/shared/config/dictionary";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { useInfiniteScroll } from "@/shared/lib/hooks";
import { Spinner } from "../../../primitives/spinner";
import "./resource-page-loader.css";

type ResourcePageLoaderProps = {
  hasMore: boolean;
  loading: boolean;
  onLoadMore: () => void;
};

// Маркер внизу таблицы: когда он виден, загружается следующая порция
export const ResourcePageLoader = ({ hasMore, loading, onLoadMore }: ResourcePageLoaderProps) => {
  const common = useDictionary(commonDictionary);
  const ref = useInfiniteScroll<HTMLDivElement>({ enabled: hasMore && !loading, onLoadMore });

  if (!hasMore) return null;

  return (
    <div ref={ref} className="resource-page-loader">
      <Spinner />
      {formatText(common.table.loadingMore, TEXT_CASE.hint)}
    </div>
  );
};

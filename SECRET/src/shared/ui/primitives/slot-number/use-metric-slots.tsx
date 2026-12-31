import { SlotNumber } from "./slot-number";

type MetricsQuery<T> = {
  data: T | undefined;
  isError: boolean;
  fetchStatus: string;
};

// Числа метрик из запроса: slot("total", (metrics) => metrics.total)
export const useMetricSlots = <T,>(query: MetricsQuery<T>) => {
  // null — запрос упал, в метрике остаётся прочерк
  const pick = (read: (metrics: T) => number) => (query.isError ? null : query.data && read(query.data));

  return {
    // Барабаны крутятся с момента отправки запроса, в том числе при повторной загрузке
    loading: query.fetchStatus === "fetching",
    slot: (key: string, read: (metrics: T) => number) => <SlotNumber metricKey={key} value={pick(read)} />,
  };
};

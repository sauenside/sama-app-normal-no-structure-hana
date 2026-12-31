import type { ReactNode } from "react";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import {

  VISIBILITY_STATUSES,
  type VisibilityLabels,
  type VisibilityStatus,
} from "@/shared/lib/visibility";
import { VisibilityDot } from "../../../primitives/visibility-status";
import { Metric } from "./resource-page-metrics";

type VisibilityMetricsProps = {
  // Число для статуса: просто цифра или, например, барабаны
  renderValue: (status: VisibilityStatus) => ReactNode;
  labels?: VisibilityLabels;
};

// Три овала «● Доступна 41» «● Недоступна 3» «○ Скрыта 5» для любой сущности с видимостью
export const VisibilityMetrics = ({ renderValue, labels }: VisibilityMetricsProps) => {
  const common = useDictionary(commonDictionary);

  return (
    <>
      {VISIBILITY_STATUSES.map((status) => (
        <Metric
          key={status}
          icon={<VisibilityDot status={status} />}
          value={renderValue(status)}
          label={(labels ?? common.visibility)[status]}
        />
      ))}
    </>
  );
};

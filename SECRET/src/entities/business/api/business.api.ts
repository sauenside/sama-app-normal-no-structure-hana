import { createResourceApi, type ResourceApi } from "@/shared/api/factories";
import {
  businessPageSchema,
  businessSchema,
  type Business,
  type BusinessInput,
  type BusinessPage,
} from "../model/schemas";

type BusinessListParams = {
  cursor: string | null;
  limit: number;
};

export type BusinessApi = ResourceApi<Business, BusinessPage, BusinessInput, BusinessListParams>;

export const businessApi: BusinessApi = createResourceApi({
  path: "/business",
  itemSchema: businessSchema,
  pageSchema: businessPageSchema,
  toSearchParams: ({ cursor, limit }) => ({ cursor: cursor ?? undefined, limit }),
});

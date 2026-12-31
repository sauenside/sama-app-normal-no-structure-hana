import { createQueryKeys } from "@/shared/api/factories";
import type { PromotionListQuery } from "./promotion.api";

export const promotionKeys = createQueryKeys<PromotionListQuery>("promotions");

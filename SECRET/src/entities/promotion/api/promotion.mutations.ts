import { promotionHooks } from "./promotion.queries";

// Мутации из фабрики: после успеха сбрасывают весь кэш акций
export const useCreatePromotion = promotionHooks.useCreate;
export const useUpdatePromotion = promotionHooks.useUpdate;
export const useBulkUpdatePromotions = promotionHooks.useBulkUpdate;
export const useBulkDeletePromotions = promotionHooks.useBulkDelete;

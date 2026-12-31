import { createQueryKeys } from "@/shared/api/factories";
import type { ReviewListQuery } from "./review.api";

export const reviewKeys = createQueryKeys<ReviewListQuery>("reviews");

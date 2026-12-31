import { request } from "@/shared/api/client";
import { remember } from "@/shared/lib/remember";
import { reviewPageSchema } from "../model/review.schema";

// Больше ста последних подряд никто не читает
const LIMIT = "100";

export const getReviews = () => remember("reviews", () => request("/reviews", reviewPageSchema, { limit: LIMIT }));

import { z } from "zod";
import { uniqueListSchema, urlSchema } from "@/shared/zod";

const LINK_TYPES = ["INSTAGRAM", "TELEGRAM", "WHATSAPP", "TIKTOK", "YOUTUBE", "FACEBOOK"] as const;

// По одной странице на каждую соцсеть
export const linksSchema = uniqueListSchema(
  z.strictObject({ type: z.enum(LINK_TYPES), url: urlSchema }),
  "type",
  LINK_TYPES.length,
);

import { z } from "zod";

// «Dodo» и «dodo» — один аккаунт
export const accountNameSchema = z.string().trim().toLowerCase().min(1).max(50);

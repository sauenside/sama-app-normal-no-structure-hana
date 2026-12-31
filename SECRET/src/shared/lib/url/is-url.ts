import { z } from "zod";
import { toUrl } from "./to-url";

// Те же правила у сервера
const urlSchema = z.url({ protocol: /^https?$/, hostname: /\./ }).max(500);

export const isUrl = (value: string) => urlSchema.safeParse(toUrl(value)).success;

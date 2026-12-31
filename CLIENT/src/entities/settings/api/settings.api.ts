import { request } from "@/shared/api/client";
import { remember } from "@/shared/lib/remember";
import { settingsSchema } from "../model/settings.schema";

export const getSettings = () => remember("settings", () => request("/settings", settingsSchema));

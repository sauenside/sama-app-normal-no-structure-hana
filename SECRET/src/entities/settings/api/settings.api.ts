import { http } from "@/shared/api/client";
import { settingsSchema, type Settings, type SettingsInput } from "../model/settings.schema";

export const settingsApi = {
  get: async (): Promise<Settings> => settingsSchema.parse((await http.get("/settings")).data),
  update: async (input: SettingsInput): Promise<Settings> =>
    settingsSchema.parse((await http.patch("/settings", input)).data),
};

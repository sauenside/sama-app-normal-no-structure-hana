"use server";

import { updateTag } from "next/cache";
import { SETTINGS_TAG } from "./settings-tag.config";

// Настройки сохранены: сервер перечитает их, и панель сразу покажет новый язык и новую валюту
export const refreshSiteSettings = async () => updateTag(SETTINGS_TAG);

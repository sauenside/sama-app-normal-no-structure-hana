import { DICTIONARIES } from "@/shared/config/dictionary";
import { getLocale } from "./get-locale";

// Тексты сайта на языке открытой страницы
export const getDictionary = async () => DICTIONARIES[await getLocale()];

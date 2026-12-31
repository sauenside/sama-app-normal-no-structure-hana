import { notFound } from "next/navigation";
import { locale } from "next/root-params";
import { isLocale } from "@/shared/config/locale";

// Язык открытой страницы, его подставляет proxy.ts. Работает в любом серверном компоненте
export const getLocale = async () => {
  const value = await locale();
  return isLocale(value) ? value : notFound();
};

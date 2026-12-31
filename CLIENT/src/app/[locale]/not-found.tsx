import type { Metadata } from "next";
import { getDictionary } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";

export const generateMetadata = async (): Promise<Metadata> => ({
  title: formatText((await getDictionary()).notFound),
});

export { NotFoundRoute as default } from "@/routes/not-found";

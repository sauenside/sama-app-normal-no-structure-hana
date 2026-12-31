"use client";

import { useLocale } from "@/shared/providers";
import { EmptyPage } from "@/shared/ui/templates/empty-page";
import { Page, PageHeader } from "@/shared/ui/templates/page";

export const NotFoundRoute = () => {
  const { dictionary } = useLocale();

  return (
    <Page>
      <PageHeader title={dictionary.notFound} />
      <EmptyPage title={dictionary.notFoundText} />
    </Page>
  );
};

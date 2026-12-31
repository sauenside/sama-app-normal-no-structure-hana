import { notFound } from "next/navigation";
import { getPost } from "@/entities/post";
import { getPageContext } from "@/entities/settings/server";
import { getPageMetadata } from "@/features/page-metadata";
import { ROUTES } from "@/shared/config/routes";
import { getLocale } from "@/shared/i18n";
import { formatDate } from "@/shared/lib/formatters";
import { Gallery } from "@/shared/ui/controls/gallery";
import { Hint } from "@/shared/ui/primitives/hint";
import { Prose } from "@/shared/ui/primitives/prose";
import { Split } from "@/shared/ui/primitives/split";
import { Page, PageContent, PageHeader, PageTitle } from "@/shared/ui/templates/page";

type PostRouteProps = { params: Promise<{ slug: string }> };

const loadPost = async (params: PostRouteProps["params"]) => {
  const post = await getPost(decodeURIComponent((await params).slug), await getLocale());
  return post ?? notFound();
};

export const generatePostMetadata = async ({ params }: PostRouteProps) => {
  const { slug, title, content, pictures, isListed } = await loadPost(params);
  return getPageMetadata({
    path: ROUTES.post(slug),
    title,
    description: content,
    picture: pictures.at(0),
    // Рассказ о вещи открывают по QR-коду на ней самой, в поиске он ни к чему
    isIndexed: isListed,
  });
};

// Новость или рассказ о вещи. По QR-коду открывается по id, из новостей по slug
export const PostRoute = async ({ params }: PostRouteProps) => {
  const [{ title, content, pictures, isListed, publishedAt }, { locale, dictionary, timeZone }] = await Promise.all([
    loadPost(params),
    getPageContext(),
  ]);

  return (
    <Page>
      {/* Рассказа о вещи в новостях нет, поэтому в шапке его собственное название */}
      <PageHeader title={isListed ? dictionary.posts : title} />
      <Split media={pictures.length > 0 && <Gallery pictures={pictures} alt={title} />}>
        <PageContent>
          {isListed && <PageTitle>{title}</PageTitle>}
          {isListed && <Hint>{formatDate(publishedAt, locale, timeZone)}</Hint>}
          {content && <Prose>{content}</Prose>}
        </PageContent>
      </Split>
    </Page>
  );
};

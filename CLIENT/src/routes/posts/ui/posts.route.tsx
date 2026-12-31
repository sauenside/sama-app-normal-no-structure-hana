import { getPosts, toPostDays } from "@/entities/post";
import { getPageContext } from "@/entities/settings/server";
import { getPageMetadata } from "@/features/page-metadata";
import { ROUTES } from "@/shared/config/routes";
import { getDictionary } from "@/shared/i18n";
import { Card } from "@/shared/ui/primitives/card";
import { EmptyPage } from "@/shared/ui/templates/empty-page";
import { Page, PageHeader, PageSection } from "@/shared/ui/templates/page";

export const generatePostsMetadata = async () =>
  getPageMetadata({ path: ROUTES.posts, title: (await getDictionary()).posts });

export const PostsRoute = async () => {
  const { locale, dictionary, timeZone, toPath } = await getPageContext();
  const posts = await getPosts(locale);

  return (
    <Page>
      <PageHeader title={dictionary.posts} />
      {posts.length === 0 && <EmptyPage title={dictionary.postsEmpty} />}
      {toPostDays(posts, dictionary, locale, timeZone).map((day) => (
        <PageSection key={day.title} title={day.title}>
          <div className="cards">
            {day.posts.map((post) => (
              <Card
                key={post.id}
                href={toPath(ROUTES.post(post.slug))}
                title={post.title}
                cover={post.cover}
                tone={posts.indexOf(post)}
              />
            ))}
          </div>
        </PageSection>
      ))}
    </Page>
  );
};

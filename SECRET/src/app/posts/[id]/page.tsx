import { PostEditorRoute } from "@/routes/post-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

type PostPageProps = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = createPageMetadata("post");

const PostPage = async ({ params }: PostPageProps) => {
  const { id } = await params;

  return <PostEditorRoute postId={id} />;
};

export default PostPage;

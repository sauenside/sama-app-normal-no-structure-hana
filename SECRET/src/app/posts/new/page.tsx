import { PostEditorRoute } from "@/routes/post-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

export const generateMetadata = createPageMetadata("postNew");

const NewPostPage = () => <PostEditorRoute />;

export default NewPostPage;

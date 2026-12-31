import { ReviewEditorRoute } from "@/routes/review-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

type ReviewPageProps = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = createPageMetadata("review");

const ReviewPage = async ({ params }: ReviewPageProps) => {
  const { id } = await params;

  return <ReviewEditorRoute reviewId={id} />;
};

export default ReviewPage;

import { PromotionEditorRoute } from "@/routes/promotion-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

type PromotionPageProps = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = createPageMetadata("promotion");

const PromotionPage = async ({ params }: PromotionPageProps) => {
  const { id } = await params;

  return <PromotionEditorRoute promotionId={id} />;
};

export default PromotionPage;

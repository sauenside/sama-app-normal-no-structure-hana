import { PromotionEditorRoute } from "@/routes/promotion-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

export const generateMetadata = createPageMetadata("promotionNew");

const NewPromotionPage = () => <PromotionEditorRoute />;

export default NewPromotionPage;

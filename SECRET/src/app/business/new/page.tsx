import { BusinessEditorRoute } from "@/routes/business-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

export const generateMetadata = createPageMetadata("businessNew");

const NewBusinessPage = () => <BusinessEditorRoute />;

export default NewBusinessPage;

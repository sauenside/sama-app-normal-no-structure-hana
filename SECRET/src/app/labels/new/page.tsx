import { LabelEditorRoute } from "@/routes/label-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

export const generateMetadata = createPageMetadata("labelNew");

const NewLabelPage = () => <LabelEditorRoute />;

export default NewLabelPage;

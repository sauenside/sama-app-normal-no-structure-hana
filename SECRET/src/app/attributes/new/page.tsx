import { AttributeEditorRoute } from "@/routes/attribute-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

export const generateMetadata = createPageMetadata("attributeNew");

const NewAttributePage = () => <AttributeEditorRoute />;

export default NewAttributePage;

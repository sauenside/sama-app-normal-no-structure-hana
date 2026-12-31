import { ComponentEditorRoute } from "@/routes/component-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

export const generateMetadata = createPageMetadata("componentNew");

const NewComponentPage = () => <ComponentEditorRoute />;

export default NewComponentPage;

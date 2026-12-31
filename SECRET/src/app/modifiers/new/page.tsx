import { ModifierEditorRoute } from "@/routes/modifier-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

export const generateMetadata = createPageMetadata("modifierNew");

const NewModifierPage = () => <ModifierEditorRoute />;

export default NewModifierPage;

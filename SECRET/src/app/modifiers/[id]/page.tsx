import { ModifierEditorRoute } from "@/routes/modifier-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

type ModifierPageProps = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = createPageMetadata("modifier");

const ModifierPage = async ({ params }: ModifierPageProps) => {
  const { id } = await params;

  return <ModifierEditorRoute modifierId={id} />;
};

export default ModifierPage;

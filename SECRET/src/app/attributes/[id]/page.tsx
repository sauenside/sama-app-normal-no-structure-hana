import { AttributeEditorRoute } from "@/routes/attribute-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

type AttributePageProps = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = createPageMetadata("attribute");

const AttributePage = async ({ params }: AttributePageProps) => {
  const { id } = await params;

  return <AttributeEditorRoute attributeId={id} />;
};

export default AttributePage;

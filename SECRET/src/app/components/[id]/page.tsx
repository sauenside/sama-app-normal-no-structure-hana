import { ComponentEditorRoute } from "@/routes/component-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

type ComponentPageProps = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = createPageMetadata("component");

const ComponentPage = async ({ params }: ComponentPageProps) => {
  const { id } = await params;

  return <ComponentEditorRoute componentId={id} />;
};

export default ComponentPage;

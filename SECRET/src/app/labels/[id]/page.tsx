import { LabelEditorRoute } from "@/routes/label-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

type LabelPageProps = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = createPageMetadata("label");

const LabelPage = async ({ params }: LabelPageProps) => {
  const { id } = await params;

  return <LabelEditorRoute labelId={id} />;
};

export default LabelPage;

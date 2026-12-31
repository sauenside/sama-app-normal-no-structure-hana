import { BusinessEditorRoute } from "@/routes/business-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

type BusinessPageProps = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = createPageMetadata("business");

const BusinessPage = async ({ params }: BusinessPageProps) => {
  const { id } = await params;

  return <BusinessEditorRoute businessId={id} />;
};

export default BusinessPage;

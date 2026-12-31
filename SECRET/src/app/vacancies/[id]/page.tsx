import { VacancyEditorRoute } from "@/routes/vacancy-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

type VacancyPageProps = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = createPageMetadata("vacancy");

const VacancyPage = async ({ params }: VacancyPageProps) => {
  const { id } = await params;

  return <VacancyEditorRoute vacancyId={id} />;
};

export default VacancyPage;

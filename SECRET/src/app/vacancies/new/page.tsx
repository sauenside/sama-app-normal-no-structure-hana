import { VacancyEditorRoute } from "@/routes/vacancy-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

export const generateMetadata = createPageMetadata("vacancyNew");

const NewVacancyPage = () => <VacancyEditorRoute />;

export default NewVacancyPage;

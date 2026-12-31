import { ROUTES } from "@/shared/config/routes";
import { CreateButton } from "@/shared/ui/resource-kit";

export const CreateVacancyButton = ({ label }: { label?: string }) => (
  <CreateButton href={ROUTES.vacancyNew} label={label} />
);

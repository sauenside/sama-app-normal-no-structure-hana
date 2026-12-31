import { ROUTES } from "@/shared/config/routes";
import { CreateButton } from "@/shared/ui/resource-kit";

export const CreateLabelButton = ({ label }: { label?: string }) => (
  <CreateButton href={ROUTES.labelNew} label={label} />
);

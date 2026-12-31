import { ROUTES } from "@/shared/config/routes";
import { CreateButton } from "@/shared/ui/resource-kit";

export const CreateComponentButton = ({ label }: { label?: string }) => (
  <CreateButton href={ROUTES.componentNew} label={label} />
);

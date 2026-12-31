import { ROUTES } from "@/shared/config/routes";
import { CreateButton } from "@/shared/ui/resource-kit";

export const CreateBusinessButton = ({ label }: { label?: string }) => (
  <CreateButton href={ROUTES.businessNew} label={label} />
);

import { ROUTES } from "@/shared/config/routes";
import { CreateButton } from "@/shared/ui/resource-kit";

export const CreateModifierButton = ({ label }: { label?: string }) => (
  <CreateButton href={ROUTES.modifierNew} label={label} />
);

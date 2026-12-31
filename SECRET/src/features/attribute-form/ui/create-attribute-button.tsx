import { ROUTES } from "@/shared/config/routes";
import { CreateButton } from "@/shared/ui/resource-kit";

export const CreateAttributeButton = ({ label }: { label?: string }) => (
  <CreateButton href={ROUTES.attributeNew} label={label} />
);

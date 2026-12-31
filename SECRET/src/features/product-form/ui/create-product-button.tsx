import { ROUTES } from "@/shared/config/routes";
import { CreateButton } from "@/shared/ui/resource-kit";

export const CreateProductButton = ({ label }: { label?: string }) => (
  <CreateButton href={ROUTES.productNew()} label={label} />
);

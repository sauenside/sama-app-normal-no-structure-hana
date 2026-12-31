import { ROUTES } from "@/shared/config/routes";
import { CreateButton } from "@/shared/ui/resource-kit";

export const CreatePostButton = ({ label }: { label?: string }) => (
  <CreateButton href={ROUTES.postNew} label={label} />
);

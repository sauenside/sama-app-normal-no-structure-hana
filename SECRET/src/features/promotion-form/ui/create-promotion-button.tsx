import { ROUTES } from "@/shared/config/routes";
import { CreateButton } from "@/shared/ui/resource-kit";

export const CreatePromotionButton = ({ label }: { label?: string }) => (
  <CreateButton href={ROUTES.promotionNew} label={label} />
);

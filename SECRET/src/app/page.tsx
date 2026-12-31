import { MenuRoute } from "@/routes/menu";
import { createPageMetadata } from "@/shared/lib/metadata";

export const generateMetadata = createPageMetadata("menu");

const MenuPage = () => <MenuRoute />;

export default MenuPage;

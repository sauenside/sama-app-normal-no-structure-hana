import { ProductEditorRoute } from "@/routes/product-editor";
import type { RouteOrigin } from "@/shared/config/routes";
import { createPageMetadata } from "@/shared/lib/metadata";

type NewProductPageProps = {
  searchParams: Promise<{ categoryId?: string; from?: RouteOrigin }>;
};

export const generateMetadata = createPageMetadata("productNew");

const NewProductPage = async ({ searchParams }: NewProductPageProps) => {
  const { categoryId, from } = await searchParams;

  return <ProductEditorRoute categoryId={categoryId} from={from} />;
};

export default NewProductPage;

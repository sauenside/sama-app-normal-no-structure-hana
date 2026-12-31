import { ProductEditorRoute } from "@/routes/product-editor";
import type { RouteOrigin } from "@/shared/config/routes";
import { createPageMetadata } from "@/shared/lib/metadata";

type ProductPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ from?: RouteOrigin }>;
};

export const generateMetadata = createPageMetadata("product");

const ProductPage = async ({ params, searchParams }: ProductPageProps) => {
  const { id } = await params;
  const { from } = await searchParams;

  return <ProductEditorRoute productId={id} from={from} />;
};

export default ProductPage;

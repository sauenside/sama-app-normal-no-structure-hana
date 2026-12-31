import { notFound } from "next/navigation";
import { getProduct, toProductData } from "@/entities/product";
import { getSettings } from "@/entities/settings";
import { getPageMetadata } from "@/features/page-metadata";
import { ROUTES } from "@/shared/config/routes";
import { getLocale } from "@/shared/i18n";
import { JsonLd } from "@/shared/ui/primitives/json-ld";
import { ProductBoard } from "@/widgets/product-board";

type ProductRouteProps = { params: Promise<{ slug: string }> };

const loadProduct = async (params: ProductRouteProps["params"]) => {
  const product = await getProduct(decodeURIComponent((await params).slug), await getLocale());
  return product ?? notFound();
};

export const generateProductMetadata = async ({ params }: ProductRouteProps) => {
  const { slug, name, description, pictures } = await loadProduct(params);
  return getPageMetadata({ path: ROUTES.product(slug), title: name, description, picture: pictures.at(0) });
};

export const ProductRoute = async ({ params }: ProductRouteProps) => {
  const [product, { currency }] = await Promise.all([loadProduct(params), getSettings()]);
  const data = toProductData(product, currency);

  return (
    <>
      {data && <JsonLd data={data} />}
      {/* key: на другом продукте выбор начинается заново */}
      <ProductBoard key={product.id} product={product} />
    </>
  );
};

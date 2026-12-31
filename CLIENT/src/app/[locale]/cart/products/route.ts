import type { NextRequest } from "next/server";
import { getProduct } from "@/entities/product";
import { isLocale } from "@/shared/config/locale";

const MAX_IDS = 100;

// Свежие продукты для корзины: цены и наличие. Кого нет в ответе, того больше нет в каталоге
export const GET = async (request: NextRequest, { params }: RouteContext<"/[locale]/cart/products">) => {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response(null, { status: 404 });

  const ids = (request.nextUrl.searchParams.get("ids") ?? "").split(",").filter(Boolean).slice(0, MAX_IDS);
  const products = await Promise.all(ids.map((id) => getProduct(id, locale)));

  return Response.json(products.filter((product) => product !== null));
};

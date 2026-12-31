import { useQuery } from "@tanstack/react-query";
import { ROUTES } from "@/shared/config/routes";
import { useLocale } from "@/shared/providers";
import type { Product } from "../model/product.schema";

// Отвечает сервер самого сайта, он уже проверил ответ API
const fetchProducts = async (path: string, signal?: AbortSignal): Promise<Product[]> => {
  const response = await fetch(path, { signal });
  if (!response.ok) throw new Error(`site answered ${response.status}`);
  return response.json();
};

// Свежие продукты по id для корзины, пока они идут — известные
export const useProductsByIds = (ids: string[], known: Product[] | undefined) => {
  const { locale, toPath } = useLocale();

  return useQuery({
    queryKey: ["products", locale, ids],
    queryFn: ({ signal }) => fetchProducts(toPath(ROUTES.cartProducts(ids)), signal),
    enabled: ids.length > 0,
    placeholderData: known,
  });
};

// Один продукт целиком: на карточке нет ни состава, ни опций. undefined — его больше нет
export const useLoadProduct = () => {
  const { toPath } = useLocale();

  return async (id: string): Promise<Product | undefined> => (await fetchProducts(toPath(ROUTES.cartProducts([id])))).at(0);
};

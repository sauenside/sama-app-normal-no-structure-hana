// Адреса без языка, язык добавляет toPath из useLocale
export const ROUTES = {
  menu: "/",
  search: "/search",
  product: (slug: string) => `/products/${encodeURIComponent(slug)}`,
  promotions: "/promotions",
  // Подходит и slug, и id
  promotion: (key: string) => `/promotions/${encodeURIComponent(key)}`,
  posts: "/posts",
  post: (slug: string) => `/posts/${encodeURIComponent(slug)}`,
  about: "/about",
  vacancies: "/vacancies",
  vacancy: (slug: string) => `/vacancies/${encodeURIComponent(slug)}`,
  reviews: "/reviews",
  // Тип сообщения уже выбран в форме
  reviewNew: (type?: string) => (type ? `/reviews/new?type=${type}` : "/reviews/new"),
  // Не страница: принимает форму отзыва
  reviewSubmit: "/reviews/submit",
  cart: "/cart",
  // Не страница: свежие продукты для корзины
  cartProducts: (ids: string[]) => `/cart/products?ids=${ids.map(encodeURIComponent).join(",")}`,
} as const;

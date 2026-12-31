// Незаданные параметры в адрес не попадают
const withQuery = (path: string, params: Record<string, string | null | undefined>) => {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== null && value !== undefined) query.set(key, value);
  }
  return query.size > 0 ? `${path}?${query}` : path;
};

// Откуда открыли форму, если не из таблицы: туда же ведёт «назад»
export type RouteOrigin = "menu";

export const ROUTES = {
  menu: "/",
  categories: "/categories",
  categoryNew: (parentId?: string | null, from?: RouteOrigin) => withQuery("/categories/new", { parentId, from }),
  category: (id: string, from?: RouteOrigin) => withQuery(`/categories/${encodeURIComponent(id)}`, { from }),
  products: "/products",
  productNew: (categoryId?: string, from?: RouteOrigin) => withQuery("/products/new", { categoryId, from }),
  product: (id: string, from?: RouteOrigin) => withQuery(`/products/${encodeURIComponent(id)}`, { from }),
  attributes: "/attributes",
  attributeNew: "/attributes/new",
  attribute: (id: string) => `/attributes/${encodeURIComponent(id)}`,
  components: "/components",
  componentNew: "/components/new",
  component: (id: string) => `/components/${encodeURIComponent(id)}`,
  labels: "/labels",
  labelNew: "/labels/new",
  label: (id: string) => `/labels/${encodeURIComponent(id)}`,
  modifiers: "/modifiers",
  modifierNew: "/modifiers/new",
  modifier: (id: string) => `/modifiers/${encodeURIComponent(id)}`,
  promotions: "/promotions",
  promotionNew: "/promotions/new",
  promotion: (id: string) => `/promotions/${encodeURIComponent(id)}`,
  posts: "/posts",
  postNew: "/posts/new",
  post: (id: string) => `/posts/${encodeURIComponent(id)}`,
  businesses: "/business",
  businessNew: "/business/new",
  business: (id: string) => `/business/${encodeURIComponent(id)}`,
  vacancies: "/vacancies",
  vacancyNew: "/vacancies/new",
  vacancy: (id: string) => `/vacancies/${encodeURIComponent(id)}`,
  reviews: "/reviews",
  review: (id: string) => `/reviews/${encodeURIComponent(id)}`,
  settings: "/settings",
  // from: куда вернуться после входа
  login: (from?: string | null) => withQuery("/login", { from }),
} as const;

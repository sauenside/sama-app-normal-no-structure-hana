import { slugify } from "@/shared/lib/slug";

// «https://instagram.com/milady» → «qr-instagram-com-milady»
export const toFileName = (link: string) => {
  const { hostname, pathname } = new URL(link);
  return slugify(`qr ${hostname}${pathname}`);
};

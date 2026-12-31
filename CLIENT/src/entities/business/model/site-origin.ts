import type { Business } from "./business.schema";

// «https://milady.com/» → «https://milady.com»; null — админ не указал адрес сайта
export const getSiteOrigin = (business: Business | undefined) =>
  business?.siteUrl ? new URL(business.siteUrl).origin : null;

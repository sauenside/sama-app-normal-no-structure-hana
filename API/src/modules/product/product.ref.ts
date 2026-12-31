import { PICTURE_REF, type ToPictureView } from "@/modules/picture";
import { POSITION_ASC, type Prisma } from "@/shared/database";

// Продукт внутри другой записи: в акции, рекомендациях, наборе
export const PRODUCT_REF = {
  select: {
    id: true,
    nameKk: true,
    nameRu: true,
    nameEn: true,
    price: true,
    unit: true,
    mediaType: true,
    emoji: true,
    isActive: true,
    isEnabled: true,
    pictures: { select: { picture: PICTURE_REF }, orderBy: POSITION_ASC, take: 1 },
  },
} satisfies Prisma.ProductDefaultArgs;

export type ProductRef = Prisma.ProductGetPayload<typeof PRODUCT_REF>;

export const toProductRef = ({ pictures, ...product }: ProductRef, toPicture: ToPictureView) => ({
  ...product,
  picture: toPicture(pictures[0]?.picture ?? null),
});

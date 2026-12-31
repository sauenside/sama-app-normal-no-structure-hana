import { Injectable } from "@nestjs/common";
import { Prisma, PrismaService } from "@/shared/database";
import type { PositionRow } from "./menu.order";

export type MenuPositions = { categories: PositionRow[]; products: PositionRow[] };

@Injectable()
export class MenuRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getPositions(categoryIds: string[], productIds: string[]): Promise<MenuPositions> {
    const select = { id: true, position: true };
    const [categories, products] = await Promise.all([
      this.prisma.category.findMany({ where: { id: { in: categoryIds } }, select }),
      this.prisma.product.findMany({ where: { id: { in: productIds } }, select }),
    ]);
    return { categories, products };
  }

  // Всё или ничего: половина нового порядка хуже старого
  async savePositions({ categories, products }: MenuPositions) {
    await this.prisma.$transaction([this.updatePositions("Category", categories), this.updatePositions("Product", products)]);
  }

  // Один запрос при любом числе записей
  private updatePositions(table: "Category" | "Product", rows: PositionRow[]) {
    return this.prisma.$executeRaw`
      UPDATE ${Prisma.raw(`"${table}"`)} AS item SET "position" = moved."position"
      FROM unnest(
        ${rows.map(({ id }) => id)}::text[],
        ${rows.map(({ position }) => position)}::int[]
      ) AS moved("id", "position")
      WHERE item."id" = moved."id"
    `;
  }
}

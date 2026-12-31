import { Injectable } from "@nestjs/common";
import type { ReorderMenuDto } from "./dto/reorder-menu.dto";
import { reorderGroups } from "./menu.order";
import { MenuRepository } from "./menu.repository";

@Injectable()
export class MenuService {
  constructor(private readonly menuRepository: MenuRepository) {}

  async reorder({ categories, products }: ReorderMenuDto) {
    const saved = await this.menuRepository.getPositions(categories.flat(), products.flat());

    await this.menuRepository.savePositions({
      categories: reorderGroups(categories, saved.categories),
      products: reorderGroups(products, saved.products),
    });
  }
}

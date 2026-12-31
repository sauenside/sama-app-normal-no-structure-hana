import { Body, Controller, HttpCode, HttpStatus, Patch } from "@nestjs/common";
import { ReorderMenuDto } from "./dto/reorder-menu.dto";
import { MenuService } from "./menu.service";

// Админка: только после входа
@Controller("secret/menu")
export class SecretMenuController {
  constructor(private readonly menuService: MenuService) {}

  @Patch("order")
  @HttpCode(HttpStatus.NO_CONTENT)
  reorder(@Body() dto: ReorderMenuDto) {
    return this.menuService.reorder(dto);
  }
}

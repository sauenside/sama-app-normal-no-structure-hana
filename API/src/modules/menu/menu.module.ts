import { Module } from "@nestjs/common";
import { SecretMenuController } from "./menu.controller";
import { MenuRepository } from "./menu.repository";
import { MenuService } from "./menu.service";

@Module({
  controllers: [SecretMenuController],
  providers: [MenuService, MenuRepository],
})
export class MenuModule {}

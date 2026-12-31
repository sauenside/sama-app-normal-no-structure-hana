import { Module } from "@nestjs/common";
import { PictureModule } from "@/modules/picture";
import { SettingsModule } from "@/modules/settings";
import { CategoryController, SecretCategoryController } from "./category.controller";
import { CategoryRepository } from "./category.repository";
import { CategoryService } from "./category.service";

@Module({
  imports: [PictureModule, SettingsModule],
  controllers: [CategoryController, SecretCategoryController],
  providers: [CategoryService, CategoryRepository],
})
export class CategoryModule {}

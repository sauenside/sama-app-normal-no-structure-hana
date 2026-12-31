import { Module } from "@nestjs/common";
import { PictureModule } from "@/modules/picture";
import { SettingsModule } from "@/modules/settings";
import { ProductController, SecretProductController } from "./product.controller";
import { ProductRepository } from "./product.repository";
import { ProductService } from "./product.service";

@Module({
  imports: [PictureModule, SettingsModule],
  controllers: [ProductController, SecretProductController],
  providers: [ProductService, ProductRepository],
})
export class ProductModule {}

import { Module } from "@nestjs/common";
import { PictureModule } from "@/modules/picture";
import { SettingsModule } from "@/modules/settings";
import { PromotionController, SecretPromotionController } from "./promotion.controller";
import { PromotionRepository } from "./promotion.repository";
import { PromotionService } from "./promotion.service";

@Module({
  imports: [PictureModule, SettingsModule],
  controllers: [PromotionController, SecretPromotionController],
  providers: [PromotionService, PromotionRepository],
})
export class PromotionModule {}

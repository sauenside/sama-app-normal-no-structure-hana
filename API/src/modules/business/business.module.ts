import { Module } from "@nestjs/common";
import { PictureModule } from "@/modules/picture";
import { SettingsModule } from "@/modules/settings";
import { BusinessController, SecretBusinessController } from "./business.controller";
import { BusinessRepository } from "./business.repository";
import { BusinessService } from "./business.service";

@Module({
  imports: [PictureModule, SettingsModule],
  controllers: [BusinessController, SecretBusinessController],
  providers: [BusinessService, BusinessRepository],
})
export class BusinessModule {}

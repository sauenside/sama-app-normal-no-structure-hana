import { Module } from "@nestjs/common";
import { SettingsModule } from "@/modules/settings";
import { AttributeController, SecretAttributeController } from "./attribute.controller";
import { AttributeRepository } from "./attribute.repository";
import { AttributeService } from "./attribute.service";

@Module({
  imports: [SettingsModule],
  controllers: [AttributeController, SecretAttributeController],
  providers: [AttributeService, AttributeRepository],
})
export class AttributeModule {}

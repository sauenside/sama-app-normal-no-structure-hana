import { Module } from "@nestjs/common";
import { SecretModifierController } from "./modifier.controller";
import { ModifierRepository } from "./modifier.repository";
import { ModifierService } from "./modifier.service";

@Module({
  controllers: [SecretModifierController],
  providers: [ModifierService, ModifierRepository],
})
export class ModifierModule {}

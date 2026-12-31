import { Module } from "@nestjs/common";
import { PictureModule } from "@/modules/picture";
import { SecretComponentController } from "./component.controller";
import { ComponentRepository } from "./component.repository";
import { ComponentService } from "./component.service";

@Module({
  imports: [PictureModule],
  controllers: [SecretComponentController],
  providers: [ComponentService, ComponentRepository],
})
export class ComponentModule {}

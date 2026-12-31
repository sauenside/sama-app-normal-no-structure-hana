import { Module } from "@nestjs/common";
import { SecretLabelController } from "./label.controller";
import { LabelRepository } from "./label.repository";
import { LabelService } from "./label.service";

@Module({
  controllers: [SecretLabelController],
  providers: [LabelService, LabelRepository],
})
export class LabelModule {}

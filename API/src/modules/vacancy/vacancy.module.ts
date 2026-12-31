import { Module } from "@nestjs/common";
import { SettingsModule } from "@/modules/settings";
import { SecretVacancyController, VacancyController } from "./vacancy.controller";
import { VacancyRepository } from "./vacancy.repository";
import { VacancyService } from "./vacancy.service";

@Module({
  imports: [SettingsModule],
  controllers: [VacancyController, SecretVacancyController],
  providers: [VacancyService, VacancyRepository],
})
export class VacancyModule {}

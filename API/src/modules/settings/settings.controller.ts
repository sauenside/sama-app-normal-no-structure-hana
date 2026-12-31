import { Body, Controller, Get, Patch } from "@nestjs/common";
import { Public } from "@/shared/auth";
import { UpdateSettingsDto } from "./dto/update-settings.dto";
import { SettingsService } from "./settings.service";

// Сайты магазинов: только чтение
@Public()
@Controller("settings")
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get()
  get() {
    return this.settingsService.getClient();
  }
}

// Админка: только после входа
@Controller("secret/settings")
export class SecretSettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get()
  get() {
    return this.settingsService.getSecret();
  }

  @Patch()
  update(@Body() dto: UpdateSettingsDto) {
    return this.settingsService.update(dto);
  }
}

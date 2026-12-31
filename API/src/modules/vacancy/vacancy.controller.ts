import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { Public } from "@/shared/auth";
import { BulkIdsDto, BulkVisibilityDto, IdParamDto, KeyParamDto } from "@/shared/dto";
import { LocaleQueryDto } from "@/shared/i18n";
import { CreateVacancyDto } from "./dto/create-vacancy.dto";
import { UpdateVacancyDto } from "./dto/update-vacancy.dto";
import { VacancyListQueryDto } from "./dto/vacancy-list-query.dto";
import { VacancyService } from "./vacancy.service";

// Сайты магазинов: только чтение и только открытые вакансии
@Public()
@Controller("vacancies")
export class VacancyController {
  constructor(private readonly vacancyService: VacancyService) {}

  @Get()
  list(@Query() { locale }: LocaleQueryDto) {
    return this.vacancyService.listVisible(locale);
  }

  @Get(":key")
  getByKey(@Param() { key }: KeyParamDto, @Query() { locale }: LocaleQueryDto) {
    return this.vacancyService.getVisibleByKey(key, locale);
  }
}

// Админка: только после входа
@Controller("secret/vacancies")
export class SecretVacancyController {
  constructor(private readonly vacancyService: VacancyService) {}

  @Get()
  list(@Query() query: VacancyListQueryDto) {
    return this.vacancyService.list(query);
  }

  @Get("metrics")
  getMetrics() {
    return this.vacancyService.getMetrics();
  }

  @Patch("bulk")
  bulkUpdate(@Body() dto: BulkVisibilityDto) {
    return this.vacancyService.bulkUpdate(dto);
  }

  @Delete("bulk")
  bulkDelete(@Body() dto: BulkIdsDto) {
    return this.vacancyService.bulkDelete(dto);
  }

  @Get(":id")
  getById(@Param() { id }: IdParamDto) {
    return this.vacancyService.getById(id);
  }

  @Post()
  create(@Body() dto: CreateVacancyDto) {
    return this.vacancyService.create(dto);
  }

  @Patch(":id")
  update(@Param() { id }: IdParamDto, @Body() dto: UpdateVacancyDto) {
    return this.vacancyService.update(id, dto);
  }
}

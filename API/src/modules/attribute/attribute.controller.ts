import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { Public } from "@/shared/auth";
import { BulkIdsDto, BulkVisibilityDto, IdParamDto } from "@/shared/dto";
import { LocaleQueryDto } from "@/shared/i18n";
import { AttributeService } from "./attribute.service";
import { AttributeListQueryDto } from "./dto/attribute-list-query.dto";
import { CreateAttributeDto } from "./dto/create-attribute.dto";
import { UpdateAttributeDto } from "./dto/update-attribute.dto";

// Сайты магазинов: только чтение и только атрибуты для фильтра
@Public()
@Controller("attributes")
export class AttributeController {
  constructor(private readonly attributeService: AttributeService) {}

  @Get()
  list(@Query() { locale }: LocaleQueryDto) {
    return this.attributeService.listFilterable(locale);
  }
}

// Админка: только после входа
@Controller("secret/attributes")
export class SecretAttributeController {
  constructor(private readonly attributeService: AttributeService) {}

  @Get()
  list(@Query() query: AttributeListQueryDto) {
    return this.attributeService.list(query);
  }

  @Get("metrics")
  getMetrics() {
    return this.attributeService.getMetrics();
  }

  @Get("options")
  listOptions() {
    return this.attributeService.listOptions();
  }

  @Patch("bulk")
  bulkUpdate(@Body() dto: BulkVisibilityDto) {
    return this.attributeService.bulkUpdate(dto);
  }

  @Delete("bulk")
  bulkDelete(@Body() dto: BulkIdsDto) {
    return this.attributeService.bulkDelete(dto);
  }

  @Get(":id")
  getById(@Param() { id }: IdParamDto) {
    return this.attributeService.getById(id);
  }

  @Post()
  create(@Body() dto: CreateAttributeDto) {
    return this.attributeService.create(dto);
  }

  @Patch(":id")
  update(@Param() { id }: IdParamDto, @Body() dto: UpdateAttributeDto) {
    return this.attributeService.update(id, dto);
  }
}

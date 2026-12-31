import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { Public } from "@/shared/auth";
import { BulkIdsDto, BulkVisibilityDto, IdParamDto } from "@/shared/dto";
import { LocaleQueryDto } from "@/shared/i18n";
import { BusinessService } from "./business.service";
import { BusinessListQueryDto } from "./dto/business-list-query.dto";
import { CreateBusinessDto } from "./dto/create-business.dto";
import { UpdateBusinessDto } from "./dto/update-business.dto";

// Сайты магазинов: только чтение и только показанные филиалы
@Public()
@Controller("business")
export class BusinessController {
  constructor(private readonly businessService: BusinessService) {}

  @Get()
  list(@Query() { locale }: LocaleQueryDto) {
    return this.businessService.listVisible(locale);
  }
}

// Админка: только после входа
@Controller("secret/business")
export class SecretBusinessController {
  constructor(private readonly businessService: BusinessService) {}

  @Get()
  list(@Query() query: BusinessListQueryDto) {
    return this.businessService.list(query);
  }

  @Patch("bulk")
  bulkUpdate(@Body() dto: BulkVisibilityDto) {
    return this.businessService.bulkUpdate(dto);
  }

  @Delete("bulk")
  bulkDelete(@Body() dto: BulkIdsDto) {
    return this.businessService.bulkDelete(dto);
  }

  @Get(":id")
  getById(@Param() { id }: IdParamDto) {
    return this.businessService.getById(id);
  }

  @Post()
  create(@Body() dto: CreateBusinessDto) {
    return this.businessService.create(dto);
  }

  @Patch(":id")
  update(@Param() { id }: IdParamDto, @Body() dto: UpdateBusinessDto) {
    return this.businessService.update(id, dto);
  }
}

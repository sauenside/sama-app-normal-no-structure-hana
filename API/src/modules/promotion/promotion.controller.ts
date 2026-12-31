import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { Public } from "@/shared/auth";
import { BulkFlagsDto, BulkIdsDto, IdParamDto, KeyParamDto } from "@/shared/dto";
import { LocaleQueryDto } from "@/shared/i18n";
import { CreatePromotionDto } from "./dto/create-promotion.dto";
import { PromotionListQueryDto } from "./dto/promotion-list-query.dto";
import { UpdatePromotionDto } from "./dto/update-promotion.dto";
import { PromotionService } from "./promotion.service";

// Сайты магазинов: только чтение и только акции, которые идут сейчас
@Public()
@Controller("promotions")
export class PromotionController {
  constructor(private readonly promotionService: PromotionService) {}

  @Get()
  list(@Query() { locale }: LocaleQueryDto) {
    return this.promotionService.listVisible(locale);
  }

  @Get(":key")
  getByKey(@Param() { key }: KeyParamDto, @Query() { locale }: LocaleQueryDto) {
    return this.promotionService.getVisibleByKey(key, locale);
  }
}

// Админка: только после входа
@Controller("secret/promotions")
export class SecretPromotionController {
  constructor(private readonly promotionService: PromotionService) {}

  @Get()
  list(@Query() query: PromotionListQueryDto) {
    return this.promotionService.list(query);
  }

  @Get("metrics")
  getMetrics() {
    return this.promotionService.getMetrics();
  }

  @Patch("bulk")
  bulkUpdate(@Body() dto: BulkFlagsDto) {
    return this.promotionService.bulkUpdate(dto);
  }

  @Delete("bulk")
  bulkDelete(@Body() dto: BulkIdsDto) {
    return this.promotionService.bulkDelete(dto);
  }

  @Get(":id")
  getById(@Param() { id }: IdParamDto) {
    return this.promotionService.getById(id);
  }

  @Post()
  create(@Body() dto: CreatePromotionDto) {
    return this.promotionService.create(dto);
  }

  @Patch(":id")
  update(@Param() { id }: IdParamDto, @Body() dto: UpdatePromotionDto) {
    return this.promotionService.update(id, dto);
  }
}

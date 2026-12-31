import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { BulkIdsDto, BulkVisibilityDto, IdParamDto } from "@/shared/dto";
import { LabelListQueryDto } from "./dto/label-list-query.dto";
import { CreateLabelDto } from "./dto/create-label.dto";
import { UpdateLabelDto } from "./dto/update-label.dto";
import { LabelService } from "./label.service";

// Только админка: сайты магазинов получат метки вместе с продуктом
@Controller("secret/labels")
export class SecretLabelController {
  constructor(private readonly labelService: LabelService) {}

  @Get()
  list(@Query() query: LabelListQueryDto) {
    return this.labelService.list(query);
  }

  @Get("metrics")
  getMetrics() {
    return this.labelService.getMetrics();
  }

  @Get("options")
  listOptions() {
    return this.labelService.listOptions();
  }

  @Patch("bulk")
  bulkUpdate(@Body() dto: BulkVisibilityDto) {
    return this.labelService.bulkUpdate(dto);
  }

  @Delete("bulk")
  bulkDelete(@Body() dto: BulkIdsDto) {
    return this.labelService.bulkDelete(dto);
  }

  @Get(":id")
  getById(@Param() { id }: IdParamDto) {
    return this.labelService.getById(id);
  }

  @Post()
  create(@Body() dto: CreateLabelDto) {
    return this.labelService.create(dto);
  }

  @Patch(":id")
  update(@Param() { id }: IdParamDto, @Body() dto: UpdateLabelDto) {
    return this.labelService.update(id, dto);
  }
}

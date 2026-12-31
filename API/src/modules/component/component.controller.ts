import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { BulkIdsDto, BulkVisibilityDto, IdParamDto } from "@/shared/dto";
import { ComponentService } from "./component.service";
import { ComponentListQueryDto } from "./dto/component-list-query.dto";
import { CreateComponentDto } from "./dto/create-component.dto";
import { UpdateComponentDto } from "./dto/update-component.dto";

// Только админка: сайты магазинов получат компоненты вместе с продуктом
@Controller("secret/components")
export class SecretComponentController {
  constructor(private readonly componentService: ComponentService) {}

  @Get()
  list(@Query() query: ComponentListQueryDto) {
    return this.componentService.list(query);
  }

  @Get("metrics")
  getMetrics() {
    return this.componentService.getMetrics();
  }

  @Get("options")
  listOptions() {
    return this.componentService.listOptions();
  }

  @Patch("bulk")
  bulkUpdate(@Body() dto: BulkVisibilityDto) {
    return this.componentService.bulkUpdate(dto);
  }

  @Delete("bulk")
  bulkDelete(@Body() dto: BulkIdsDto) {
    return this.componentService.bulkDelete(dto);
  }

  @Get(":id")
  getById(@Param() { id }: IdParamDto) {
    return this.componentService.getById(id);
  }

  @Post()
  create(@Body() dto: CreateComponentDto) {
    return this.componentService.create(dto);
  }

  @Patch(":id")
  update(@Param() { id }: IdParamDto, @Body() dto: UpdateComponentDto) {
    return this.componentService.update(id, dto);
  }
}

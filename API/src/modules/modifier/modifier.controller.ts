import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { BulkFlagsDto, BulkIdsDto, IdParamDto } from "@/shared/dto";
import { CreateModifierDto } from "./dto/create-modifier.dto";
import { ModifierListQueryDto } from "./dto/modifier-list-query.dto";
import { UpdateModifierDto } from "./dto/update-modifier.dto";
import { ModifierService } from "./modifier.service";

// Только админка: сайты магазинов получат модификаторы вместе с продуктом
@Controller("secret/modifiers")
export class SecretModifierController {
  constructor(private readonly modifierService: ModifierService) {}

  @Get()
  list(@Query() query: ModifierListQueryDto) {
    return this.modifierService.list(query);
  }

  @Get("metrics")
  getMetrics() {
    return this.modifierService.getMetrics();
  }

  @Get("options")
  listOptions() {
    return this.modifierService.listOptions();
  }

  @Patch("bulk")
  bulkUpdate(@Body() dto: BulkFlagsDto) {
    return this.modifierService.bulkUpdate(dto);
  }

  @Delete("bulk")
  bulkDelete(@Body() dto: BulkIdsDto) {
    return this.modifierService.bulkDelete(dto);
  }

  @Get(":id")
  getById(@Param() { id }: IdParamDto) {
    return this.modifierService.getById(id);
  }

  @Post()
  create(@Body() dto: CreateModifierDto) {
    return this.modifierService.create(dto);
  }

  @Patch(":id")
  update(@Param() { id }: IdParamDto, @Body() dto: UpdateModifierDto) {
    return this.modifierService.update(id, dto);
  }
}

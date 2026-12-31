import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { Public } from "@/shared/auth";
import { BulkFlagsDto, BulkIdsDto, IdParamDto, KeyParamDto } from "@/shared/dto";
import { LocaleQueryDto } from "@/shared/i18n";
import { CreateProductDto } from "./dto/create-product.dto";
import { ProductListQueryDto } from "./dto/product-list-query.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
import { VisibleProductQueryDto } from "./dto/visible-product-query.dto";
import { ProductService } from "./product.service";

// Сайты магазинов: только чтение и только продукты, которые показаны вместе со своей категорией
@Public()
@Controller("products")
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  list(@Query() query: VisibleProductQueryDto) {
    return this.productService.listVisible(query);
  }

  @Get(":key")
  getByKey(@Param() { key }: KeyParamDto, @Query() { locale }: LocaleQueryDto) {
    return this.productService.getVisibleByKey(key, locale);
  }
}

// Админка: только после входа
@Controller("secret/products")
export class SecretProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  list(@Query() query: ProductListQueryDto) {
    return this.productService.list(query);
  }

  @Get("metrics")
  getMetrics() {
    return this.productService.getMetrics();
  }

  @Patch("bulk")
  bulkUpdate(@Body() dto: BulkFlagsDto) {
    return this.productService.bulkUpdate(dto);
  }

  @Delete("bulk")
  bulkDelete(@Body() dto: BulkIdsDto) {
    return this.productService.bulkDelete(dto);
  }

  @Get(":id")
  getById(@Param() { id }: IdParamDto) {
    return this.productService.getById(id);
  }

  @Post()
  create(@Body() dto: CreateProductDto) {
    return this.productService.create(dto);
  }

  @Patch(":id")
  update(@Param() { id }: IdParamDto, @Body() dto: UpdateProductDto) {
    return this.productService.update(id, dto);
  }
}

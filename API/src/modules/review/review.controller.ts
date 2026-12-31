import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Query } from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import { Public } from "@/shared/auth";
import { BulkIdsDto, IdParamDto } from "@/shared/dto";
import { BulkReviewStatusDto } from "./dto/bulk-review-status.dto";
import { CreateReviewDto } from "./dto/create-review.dto";
import { ReviewListQueryDto } from "./dto/review-list-query.dto";
import { UpdateReviewDto } from "./dto/update-review.dto";
import { VisibleReviewQueryDto } from "./dto/visible-review-query.dto";
import { ReviewService } from "./review.service";

// Писать может кто угодно без входа, поэтому с одного адреса не больше 5 отзывов в час
const SUBMIT_LIMIT = { default: { ttl: 3_600_000, limit: 5 } };

// Сайты магазинов: показанные отзывы и отправка нового
@Public()
@Controller("reviews")
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @Get()
  list(@Query() query: VisibleReviewQueryDto) {
    return this.reviewService.listVisible(query);
  }

  @Post()
  @Throttle(SUBMIT_LIMIT)
  @HttpCode(HttpStatus.NO_CONTENT)
  submit(@Body() dto: CreateReviewDto) {
    return this.reviewService.submit(dto);
  }
}

// Админка: только после входа. Создания нет, отзывы приходят с сайта
@Controller("secret/reviews")
export class SecretReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @Get()
  list(@Query() query: ReviewListQueryDto) {
    return this.reviewService.list(query);
  }

  @Get("metrics")
  getMetrics() {
    return this.reviewService.getMetrics();
  }

  @Patch("bulk")
  bulkUpdate(@Body() dto: BulkReviewStatusDto) {
    return this.reviewService.bulkUpdate(dto);
  }

  @Delete("bulk")
  bulkDelete(@Body() dto: BulkIdsDto) {
    return this.reviewService.bulkDelete(dto);
  }

  @Get(":id")
  getById(@Param() { id }: IdParamDto) {
    return this.reviewService.getById(id);
  }

  @Patch(":id")
  update(@Param() { id }: IdParamDto, @Body() dto: UpdateReviewDto) {
    return this.reviewService.update(id, dto);
  }
}

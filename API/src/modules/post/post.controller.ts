import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { Public } from "@/shared/auth";
import { BulkIdsDto, BulkVisibilityDto, IdParamDto, KeyParamDto } from "@/shared/dto";
import { LocaleQueryDto } from "@/shared/i18n";
import { CreatePostDto } from "./dto/create-post.dto";
import { PostListQueryDto } from "./dto/post-list-query.dto";
import { UpdatePostDto } from "./dto/update-post.dto";
import { VisiblePostQueryDto } from "./dto/visible-post-query.dto";
import { PostService } from "./post.service";

// Сайты магазинов: только чтение. Список это новости, а по ключу открывается любая показанная публикация
@Public()
@Controller("posts")
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Get()
  list(@Query() query: VisiblePostQueryDto) {
    return this.postService.listNews(query);
  }

  @Get(":key")
  getByKey(@Param() { key }: KeyParamDto, @Query() { locale }: LocaleQueryDto) {
    return this.postService.getVisibleByKey(key, locale);
  }
}

// Админка: только после входа
@Controller("secret/posts")
export class SecretPostController {
  constructor(private readonly postService: PostService) {}

  @Get()
  list(@Query() query: PostListQueryDto) {
    return this.postService.list(query);
  }

  @Get("metrics")
  getMetrics() {
    return this.postService.getMetrics();
  }

  @Patch("bulk")
  bulkUpdate(@Body() dto: BulkVisibilityDto) {
    return this.postService.bulkUpdate(dto);
  }

  @Delete("bulk")
  bulkDelete(@Body() dto: BulkIdsDto) {
    return this.postService.bulkDelete(dto);
  }

  @Get(":id")
  getById(@Param() { id }: IdParamDto) {
    return this.postService.getById(id);
  }

  @Post()
  create(@Body() dto: CreatePostDto) {
    return this.postService.create(dto);
  }

  @Patch(":id")
  update(@Param() { id }: IdParamDto, @Body() dto: UpdatePostDto) {
    return this.postService.update(id, dto);
  }
}

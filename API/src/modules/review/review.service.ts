import { Injectable } from "@nestjs/common";
import { SettingsService } from "@/modules/settings";
import { ReviewType } from "@/shared/database";
import type { BulkIdsDto } from "@/shared/dto";
import { assertAllFound } from "@/shared/errors";
import { toCursorPage, toPrismaPage, type CursorQuery } from "@/shared/pagination";
import type { BulkReviewStatusDto } from "./dto/bulk-review-status.dto";
import type { CreateReviewDto } from "./dto/create-review.dto";
import type { ReviewListQuery } from "./dto/review-list-query.dto";
import type { UpdateReviewDto } from "./dto/update-review.dto";
import { isStatusAllowed } from "./review.config";
import { ReviewError } from "./review.errors";
import { toAverageRating, toClientReview } from "./review.mapper";
import { ReviewRepository } from "./review.repository";

@Injectable()
export class ReviewService {
  constructor(
    private readonly reviewRepository: ReviewRepository,
    private readonly settingsService: SettingsService,
  ) {}

  async list(query: ReviewListQuery) {
    const { search, type, status, rating, sortBy, sortOrder } = query;
    const [reviews, total] = await this.reviewRepository.findPage(
      { search, type, status, rating },
      { sortBy, sortOrder },
      toPrismaPage(query),
    );
    return toCursorPage(reviews, total, query);
  }

  async getMetrics() {
    const { total, averageRating, ...status } = await this.reviewRepository.countMetrics();
    return { total, status, averageRating: toAverageRating(averageRating) };
  }

  async getById(id: string) {
    const review = await this.reviewRepository.findById(id);
    if (!review) throw ReviewError.notFound();
    return review;
  }

  async update(id: string, dto: UpdateReviewDto) {
    const { type } = await this.getById(id);
    if (dto.status && !isStatusAllowed(type, dto.status)) throw ReviewError.statusNotAllowed([id]);
    // На предложение и жалобу отвечают по контакту, а не на сайте
    if (dto.reply && type !== ReviewType.REVIEW) throw ReviewError.replyNotAllowed();
    return this.reviewRepository.update(id, dto);
  }

  bulkUpdate({ ids, status }: BulkReviewStatusDto) {
    return this.reviewRepository.transaction(async (client) => {
      const reviews = await this.reviewRepository.findTypes(ids, client);
      assertAllFound(ids, reviews, ReviewError.notFound);

      const unsuitable = reviews.filter(({ type }) => !isStatusAllowed(type, status));
      if (unsuitable.length > 0) throw ReviewError.statusNotAllowed(unsuitable.map(({ id }) => id));

      const { count } = await this.reviewRepository.updateMany(ids, { status }, client);
      return { count };
    });
  }

  bulkDelete({ ids }: BulkIdsDto) {
    return this.reviewRepository.transaction(async (client) => {
      assertAllFound(ids, await this.reviewRepository.findTypes(ids, client), ReviewError.notFound);
      const { count } = await this.reviewRepository.deleteMany(ids, client);
      return { count };
    });
  }

  async listVisible(query: CursorQuery) {
    const [{ showReviews }, [reviews, total]] = await Promise.all([
      this.settingsService.getClient(),
      this.reviewRepository.findVisiblePage(toPrismaPage(query)),
    ]);
    // Владелец выключил отзывы на сайте: не отдаём их
    if (!showReviews) return toCursorPage([], 0, query);

    return toCursorPage(reviews.map(toClientReview), total, query);
  }

  // Новое обращение ждёт решения админа, поэтому сайту его не возвращаем
  async submit(dto: CreateReviewDto) {
    await this.reviewRepository.create(dto);
  }
}

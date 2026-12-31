import { Module } from "@nestjs/common";
import { SettingsModule } from "@/modules/settings";
import { ReviewController, SecretReviewController } from "./review.controller";
import { ReviewRepository } from "./review.repository";
import { ReviewService } from "./review.service";

@Module({
  imports: [SettingsModule],
  controllers: [ReviewController, SecretReviewController],
  providers: [ReviewService, ReviewRepository],
})
export class ReviewModule {}

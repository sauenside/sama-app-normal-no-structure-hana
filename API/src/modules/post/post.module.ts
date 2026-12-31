import { Module } from "@nestjs/common";
import { PictureModule } from "@/modules/picture";
import { SettingsModule } from "@/modules/settings";
import { PostController, SecretPostController } from "./post.controller";
import { PostRepository } from "./post.repository";
import { PostService } from "./post.service";

@Module({
  imports: [PictureModule, SettingsModule],
  controllers: [PostController, SecretPostController],
  providers: [PostService, PostRepository],
})
export class PostModule {}

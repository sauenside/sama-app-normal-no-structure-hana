import { Module } from "@nestjs/common";
import { JwtModule, type JwtSignOptions } from "@nestjs/jwt";
import { ThrottlerModule } from "@nestjs/throttler";
import { AttributeModule } from "@/modules/attribute";
import { AuthModule } from "@/modules/auth";
import { BusinessModule } from "@/modules/business/business.module";
import { CategoryModule } from "@/modules/category";
import { ComponentModule } from "@/modules/component/component.module";
import { LabelModule } from "@/modules/label/label.module";
import { MenuModule } from "@/modules/menu/menu.module";
import { ModifierModule } from "@/modules/modifier/modifier.module";
import { PictureModule } from "@/modules/picture";
import { PostModule } from "@/modules/post/post.module";
import { ProductModule } from "@/modules/product/product.module";
import { PromotionModule } from "@/modules/promotion";
import { ReviewModule } from "@/modules/review/review.module";
import { SettingsModule } from "@/modules/settings";
import { VacancyModule } from "@/modules/vacancy/vacancy.module";
import { AppConfigModule, AppConfigService } from "@/shared/config";
import { PrismaModule } from "@/shared/database";
import { HealthModule } from "@/shared/health";
import { StorageModule } from "@/shared/storage";
import { APP_PROVIDERS } from "./app.providers";

@Module({
  imports: [
    AppConfigModule,
    PrismaModule,
    StorageModule,
    HealthModule,
    ThrottlerModule.forRootAsync({
      inject: [AppConfigService],
      useFactory: (config: AppConfigService) => ({
        throttlers: [{ name: "default", ttl: config.throttle.ttlMs, limit: config.throttle.limit }],
      }),
    }),
    JwtModule.registerAsync({
      global: true,
      inject: [AppConfigService],
      useFactory: (config: AppConfigService) => ({
        secret: config.jwt.accessSecret,
        signOptions: { expiresIn: config.jwt.accessExpiresIn as JwtSignOptions["expiresIn"] },
      }),
    }),
    AuthModule,
    SettingsModule,
    PictureModule,
    CategoryModule,
    AttributeModule,
    ComponentModule,
    ModifierModule,
    LabelModule,
    PromotionModule,
    ProductModule,
    MenuModule,
    BusinessModule,
    PostModule,
    VacancyModule,
    ReviewModule,
  ],
  providers: APP_PROVIDERS,
})
export class AppModule {}

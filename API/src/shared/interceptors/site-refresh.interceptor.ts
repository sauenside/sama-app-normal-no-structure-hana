import { Injectable, Logger, type CallHandler, type ExecutionContext, type NestInterceptor } from "@nestjs/common";
import type { Request } from "express";
import { mergeMap } from "rxjs";
import { AppConfigService } from "../config";

const SECRET_PATH = "/secret/";
// Вход и выход сайт не меняют
const AUTH_PATH = "/secret/auth/";
const REFRESH_TIMEOUT_MS = 2000;

// Админ что-то поменял: просим сайт забыть старые ответы, чтобы покупатель увидел правку сразу.
// Ждём сайт до ответа панели: админ обновит страницу сайта и увидит уже новое
@Injectable()
export class SiteRefreshInterceptor implements NestInterceptor {
  private readonly logger = new Logger("Site");

  constructor(private readonly config: AppConfigService) {}

  intercept(context: ExecutionContext, next: CallHandler) {
    const { method, path } = context.switchToHttp().getRequest<Request>();
    if (method === "GET" || !path.startsWith(SECRET_PATH) || path.startsWith(AUTH_PATH)) return next.handle();

    return next.handle().pipe(
      mergeMap(async (body: unknown) => {
        await this.refresh();
        return body;
      }),
    );
  }

  // Сайт не отвечает — правка всё равно сохранена, он сам обновится чуть позже
  private async refresh() {
    const { origin, refreshKey } = this.config.site;
    try {
      const response = await fetch(`${origin}/refresh`, {
        method: "POST",
        headers: { authorization: `Bearer ${refreshKey}` },
        signal: AbortSignal.timeout(REFRESH_TIMEOUT_MS),
      });
      if (!response.ok) this.logger.warn(`site refused to refresh: ${response.status}`);
    } catch (error) {
      this.logger.warn(`site is not refreshed: ${String(error)}`);
    }
  }
}

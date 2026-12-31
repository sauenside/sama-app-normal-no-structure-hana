import { setTimeout as wait } from "node:timers/promises";
import { Injectable, Logger, type OnModuleDestroy, type OnModuleInit } from "@nestjs/common";
import { PrismaPg } from "@prisma/adapter-pg";
import { AppConfigService } from "../config";
import { getDatabaseErrorReason } from "../errors";
import { PrismaClient } from "./generated/client";
import { PRISMA_GLOBAL_OMIT } from "./prisma-omit";

// База далеко: новое соединение открывается около двух секунд. Транзакция ждёт его столько же,
// сколько пул, иначе после простоя запрос падает раньше, чем соединение успеет открыться
const CONNECTION_TIMEOUT_MS = 5_000;

const RECONNECT_DELAY_MS = 5_000;

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger("Database");
  private isStopped = false;

  constructor(config: AppConfigService) {
    super({
      adapter: new PrismaPg({
        connectionString: config.databaseUrl,
        max: config.databasePoolMax,
        connectionTimeoutMillis: CONNECTION_TIMEOUT_MS,
        idleTimeoutMillis: 30_000,
        statement_timeout: config.requestTimeoutMs,
      }),
      omit: PRISMA_GLOBAL_OMIT,
      // Без timeout Prisma обрывает транзакцию через 5 секунд, а несколько запросов подряд бывают дольше
      transactionOptions: { maxWait: CONNECTION_TIMEOUT_MS, timeout: config.requestTimeoutMs },
    });
  }

  // Запуск не ждёт базу: пока её нет, сервер отвечает «недоступен» и подключается, как только она появится
  onModuleInit() {
    void this.connect();
  }

  async onModuleDestroy() {
    this.isStopped = true;
    await this.$disconnect();
  }

  async ping() {
    await this.$queryRaw`SELECT 1`;
  }

  private async connect() {
    while (!this.isStopped) {
      try {
        await this.ping();
        this.logger.log("database connected");
        return;
      } catch (error) {
        const reason = getDatabaseErrorReason(error);
        this.logger.warn(`database unavailable, retry in: ${RECONNECT_DELAY_MS / 1_000}s, reason: ${reason}`);
        // ref: false — ожидание не мешает процессу завершиться
        await wait(RECONNECT_DELAY_MS, undefined, { ref: false });
      }
    }
  }
}

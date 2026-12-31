import { Injectable } from "@nestjs/common";
import { AuthError } from "./auth.errors";

const MAX_ATTEMPTS = 5;
const LOCK_MS = 15 * 60_000;

type Attempts = { count: number; resetAt: number };

// Защита от подбора пароля: пять ошибок подряд — и четверть часа новые попытки не принимаем.
// Сервер один, поэтому хватает памяти процесса
@Injectable()
export class PasswordAttemptsService {
  private readonly attempts = new Map<string, Attempts>();

  // Попытку считаем до проверки пароля: иначе сотня запросов сразу прошла бы мимо счётчика
  start(key: string) {
    const now = Date.now();
    this.forgetExpired(now);

    const { count, resetAt } = this.attempts.get(key) ?? { count: 0, resetAt: now + LOCK_MS };
    if (count >= MAX_ATTEMPTS) throw AuthError.tooManyAttempts();
    this.attempts.set(key, { count: count + 1, resetAt });
  }

  succeed(key: string) {
    this.attempts.delete(key);
  }

  private forgetExpired(now: number) {
    for (const [key, { resetAt }] of this.attempts) {
      if (resetAt <= now) this.attempts.delete(key);
    }
  }
}

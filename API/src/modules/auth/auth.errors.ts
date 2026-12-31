import { HttpStatus } from "@nestjs/common";
import { AppError } from "@/shared/errors";

export const AuthError = {
  // Не уточняем, что именно неверно: иначе имена аккаунтов можно было бы перебрать
  invalidCredentials: () => new AppError("INVALID_CREDENTIALS", HttpStatus.UNAUTHORIZED, "wrong name or password"),

  accountDisabled: () => new AppError("ACCOUNT_DISABLED", HttpStatus.FORBIDDEN, "account is disabled"),

  tooManyAttempts: () =>
    new AppError("TOO_MANY_ATTEMPTS", HttpStatus.TOO_MANY_REQUESTS, "too many attempts, try again later"),

  wrongPassword: () =>
    new AppError("WRONG_PASSWORD", HttpStatus.BAD_REQUEST, "wrong current password", {
      currentPassword: "wrong current password",
    }),
};

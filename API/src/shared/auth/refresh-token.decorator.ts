import { createParamDecorator, type ExecutionContext } from "@nestjs/common";
import type { Request } from "express";
import { AppError } from "../errors";
import { REFRESH_TOKEN_COOKIE } from "./auth-cookies";

export const RefreshToken = createParamDecorator((_data: unknown, context: ExecutionContext): string => {
  const token: unknown = context.switchToHttp().getRequest<Request>().cookies?.[REFRESH_TOKEN_COOKIE];
  if (typeof token !== "string" || !token) throw AppError.unauthorized();
  return token;
});

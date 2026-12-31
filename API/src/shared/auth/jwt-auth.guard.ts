import { Injectable, type CanActivate, type ExecutionContext } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { JwtService } from "@nestjs/jwt";
import type { Request } from "express";
import { AppError } from "../errors";
import { accessTokenPayloadSchema } from "./access-token-payload.schema";
import { ACCESS_TOKEN_COOKIE } from "./auth-cookies";
import { IS_PUBLIC_KEY } from "./public.decorator";

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly jwtService: JwtService,
  ) {}

  async canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [context.getHandler(), context.getClass()]);
    if (isPublic) return true;

    const request = context.switchToHttp().getRequest<Request>();
    const token: unknown = request.cookies?.[ACCESS_TOKEN_COOKIE];
    if (typeof token !== "string" || !token) throw AppError.unauthorized();

    try {
      const payload: unknown = await this.jwtService.verifyAsync(token);
      request.auth = accessTokenPayloadSchema.parse(payload);
      return true;
    } catch {
      throw AppError.unauthorized("session expired or invalid");
    }
  }
}

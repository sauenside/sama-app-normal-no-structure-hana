import { createParamDecorator, type ExecutionContext } from "@nestjs/common";
import type { Request } from "express";
import { AppError } from "../errors";
import type { AccessTokenPayload } from "./access-token-payload.schema";

export const CurrentAuth = createParamDecorator(
  (_data: unknown, context: ExecutionContext): AccessTokenPayload => {
    const { auth } = context.switchToHttp().getRequest<Request>();
    if (!auth) throw AppError.unauthorized();
    return auth;
  },
);

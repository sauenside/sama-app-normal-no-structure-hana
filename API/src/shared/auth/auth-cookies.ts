import type { CookieOptions, Response } from "express";
import type { AppConfigService } from "../config";

export const ACCESS_TOKEN_COOKIE = "access_token";
export const REFRESH_TOKEN_COOKIE = "refresh_token";

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

// Весь сайт панели: по refresh token её сервер понимает, что вход есть
const baseOptions = (config: AppConfigService): CookieOptions => ({
  path: "/",
  httpOnly: true,
  secure: config.isProduction,
  sameSite: "lax",
});

export const setAuthCookies = (response: Response, tokens: AuthTokens, config: AppConfigService) => {
  response.cookie(ACCESS_TOKEN_COOKIE, tokens.accessToken, {
    ...baseOptions(config),
    maxAge: config.jwt.accessMaxAgeMs,
  });
  response.cookie(REFRESH_TOKEN_COOKIE, tokens.refreshToken, {
    ...baseOptions(config),
    maxAge: config.jwt.refreshMaxAgeMs,
  });
};

export const clearAuthCookies = (response: Response, config: AppConfigService) => {
  response.clearCookie(ACCESS_TOKEN_COOKIE, baseOptions(config));
  response.clearCookie(REFRESH_TOKEN_COOKIE, baseOptions(config));
};

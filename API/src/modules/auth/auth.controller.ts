import { Body, Controller, Get, HttpCode, HttpStatus, Ip, Patch, Post, Res } from "@nestjs/common";
import type { Response } from "express";
import {
  clearAuthCookies,
  CurrentAuth,
  Public,
  RefreshToken,
  setAuthCookies,
  type AccessTokenPayload,
} from "@/shared/auth";
import { AppConfigService } from "@/shared/config";
import { AppError } from "@/shared/errors";
import { AuthService } from "./auth.service";
import { ChangePasswordDto } from "./dto/change-password.dto";
import { LoginDto } from "./dto/login.dto";

// Токены уходят только в cookie: код страницы их не видит
@Controller("secret/auth")
export class SecretAuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly config: AppConfigService,
  ) {}

  @Public()
  @Post("login")
  @HttpCode(HttpStatus.NO_CONTENT)
  async login(@Body() dto: LoginDto, @Ip() ip: string, @Res({ passthrough: true }) response: Response) {
    setAuthCookies(response, await this.authService.login(dto, ip), this.config);
  }

  // Access token закончился: выдаём новый, если вход ещё действует
  @Public()
  @Post("refresh")
  @HttpCode(HttpStatus.NO_CONTENT)
  async refresh(@RefreshToken() refreshToken: string, @Res({ passthrough: true }) response: Response) {
    const tokens = await this.authService.refresh(refreshToken);
    if (!tokens) {
      clearAuthCookies(response, this.config);
      throw AppError.unauthorized("session expired or invalid");
    }
    setAuthCookies(response, tokens, this.config);
  }

  @Public()
  @Post("logout")
  @HttpCode(HttpStatus.NO_CONTENT)
  async logout(@RefreshToken() refreshToken: string, @Res({ passthrough: true }) response: Response) {
    await this.authService.logout(refreshToken);
    clearAuthCookies(response, this.config);
  }

  @Get("account")
  getAccount(@CurrentAuth() { sub }: AccessTokenPayload) {
    return this.authService.getAccount(sub);
  }

  @Patch("password")
  @HttpCode(HttpStatus.NO_CONTENT)
  changePassword(
    @CurrentAuth() { sub }: AccessTokenPayload,
    @Body() dto: ChangePasswordDto,
    @RefreshToken() refreshToken: string,
  ) {
    return this.authService.changePassword(sub, dto, refreshToken);
  }
}

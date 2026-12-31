import { createHash, randomBytes } from "node:crypto";
import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { hash, verify } from "argon2";
import type { AccessTokenPayload, AuthTokens } from "@/shared/auth";
import { AppConfigService } from "@/shared/config";
import { AppError } from "@/shared/errors";
import { AuthError } from "./auth.errors";
import { AuthRepository } from "./auth.repository";
import type { ChangePasswordDto } from "./dto/change-password.dto";
import type { LoginDto } from "./dto/login.dto";
import { PasswordAttemptsService } from "./password-attempts.service";

const REFRESH_TOKEN_BYTES = 32;

// Токен случайный и длинный, подобрать его нельзя, поэтому медленный argon2 здесь не нужен
const toTokenHash = (token: string) => createHash("sha256").update(token).digest("hex");

@Injectable()
export class AuthService {
  // С ним сравниваем пароль, когда аккаунта нет: по времени ответа не узнать, какие имена заняты
  private readonly unknownPasswordHash = hash(randomBytes(REFRESH_TOKEN_BYTES));

  constructor(
    private readonly authRepository: AuthRepository,
    private readonly passwordAttempts: PasswordAttemptsService,
    private readonly jwtService: JwtService,
    private readonly config: AppConfigService,
  ) {}

  async login({ name, password }: LoginDto, ip: string): Promise<AuthTokens> {
    const attemptsKey = `login ${ip} ${name}`;
    this.passwordAttempts.start(attemptsKey);

    const account = await this.authRepository.findAccountByName(name);
    const isCorrect = await verify(account?.passwordHash ?? (await this.unknownPasswordHash), password);
    if (!account || !isCorrect) throw AuthError.invalidCredentials();

    this.passwordAttempts.succeed(attemptsKey);
    if (!account.isActive) throw AuthError.accountDisabled();

    const refreshToken = randomBytes(REFRESH_TOKEN_BYTES).toString("base64url");
    await this.authRepository.createSession({
      accountId: account.id,
      tokenHash: toTokenHash(refreshToken),
      expiresAt: this.toExpiresAt(),
    });
    return { accessToken: await this.signAccessToken(account.id), refreshToken };
  }

  // Refresh token остаётся прежним: две вкладки обновляют вход одновременно, и с новым токеном вторая бы вышла.
  // null — войти нужно заново
  async refresh(refreshToken: string): Promise<AuthTokens | null> {
    const session = await this.authRepository.prolongSession(toTokenHash(refreshToken), this.toExpiresAt());
    return session && { accessToken: await this.signAccessToken(session.accountId), refreshToken };
  }

  async logout(refreshToken: string) {
    await this.authRepository.deleteSession(toTokenHash(refreshToken));
  }

  async getAccount(id: string) {
    const { name } = await this.findAccount(id);
    return { name };
  }

  // На этом устройстве остаёмся, остальные выходят
  async changePassword(accountId: string, { currentPassword, newPassword }: ChangePasswordDto, refreshToken: string) {
    const attemptsKey = `password ${accountId}`;
    this.passwordAttempts.start(attemptsKey);

    const { passwordHash } = await this.findAccount(accountId);
    if (!(await verify(passwordHash, currentPassword))) throw AuthError.wrongPassword();

    this.passwordAttempts.succeed(attemptsKey);
    await this.authRepository.updateAccount(
      accountId,
      { passwordHash: await hash(newPassword) },
      toTokenHash(refreshToken),
    );
  }

  private async findAccount(id: string) {
    const account = await this.authRepository.findAccount(id);
    if (!account?.isActive) throw AppError.unauthorized();
    return account;
  }

  private toExpiresAt() {
    return new Date(Date.now() + this.config.jwt.refreshMaxAgeMs);
  }

  private signAccessToken(accountId: string) {
    return this.jwtService.signAsync({ sub: accountId } satisfies AccessTokenPayload);
  }
}

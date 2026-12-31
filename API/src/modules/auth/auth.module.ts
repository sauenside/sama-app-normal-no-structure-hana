import { Module } from "@nestjs/common";
import { AccountService } from "./account.service";
import { SecretAuthController } from "./auth.controller";
import { AuthRepository } from "./auth.repository";
import { AuthService } from "./auth.service";
import { PasswordAttemptsService } from "./password-attempts.service";

@Module({
  controllers: [SecretAuthController],
  providers: [AuthService, AuthRepository, PasswordAttemptsService, AccountService],
  exports: [AccountService],
})
export class AuthModule {}

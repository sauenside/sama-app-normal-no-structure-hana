import { Injectable } from "@nestjs/common";
import { hash } from "argon2";
import { AuthRepository } from "./auth.repository";
import { accountNameSchema } from "./dto/account-name.schema";
import { newPasswordSchema } from "./dto/password.schema";

// Управление аккаунтами из команды npm run account: через сайт они не создаются
@Injectable()
export class AccountService {
  constructor(private readonly authRepository: AuthRepository) {}

  async create(name: string, password: string) {
    await this.authRepository.createAccount(accountNameSchema.parse(name), await this.toPasswordHash(password));
  }

  async setPassword(name: string, password: string) {
    await this.update(name, { passwordHash: await this.toPasswordHash(password) });
  }

  async setActive(name: string, isActive: boolean) {
    await this.update(name, { isActive });
  }

  private async update(name: string, data: { passwordHash: string } | { isActive: boolean }) {
    const account = await this.authRepository.findAccountByName(accountNameSchema.parse(name));
    if (!account) throw new Error("account not found");
    await this.authRepository.updateAccount(account.id, data);
  }

  private toPasswordHash(password: string) {
    return hash(newPasswordSchema.parse(password));
  }
}

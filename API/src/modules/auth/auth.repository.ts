import { Injectable } from "@nestjs/common";
import { PrismaService, type Prisma } from "@/shared/database";

type NewSession = Pick<Prisma.SessionUncheckedCreateInput, "accountId" | "tokenHash" | "expiresAt">;

@Injectable()
export class AuthRepository {
  constructor(private readonly prisma: PrismaService) {}

  findAccountByName(name: string) {
    return this.prisma.account.findUnique({ where: { name } });
  }

  findAccount(id: string) {
    return this.prisma.account.findUnique({ where: { id } });
  }

  createAccount(name: string, passwordHash: string) {
    return this.prisma.account.create({ data: { name, passwordHash } });
  }

  // Заодно убираем законченные входы: больше они никому не нужны
  createSession(session: NewSession) {
    return this.prisma.$transaction([
      this.prisma.session.deleteMany({ where: { expiresAt: { lte: new Date() } } }),
      this.prisma.session.create({ data: session }),
    ]);
  }

  // Отодвигает срок действующего входа. null — он закончился, его закрыли или аккаунт отключён
  async prolongSession(tokenHash: string, expiresAt: Date) {
    const [session] = await this.prisma.session.updateManyAndReturn({
      where: { tokenHash, expiresAt: { gt: new Date() }, account: { isActive: true } },
      data: { expiresAt },
    });
    return session ?? null;
  }

  deleteSession(tokenHash: string) {
    return this.prisma.session.deleteMany({ where: { tokenHash } });
  }

  // Новый пароль или отключение аккаунта закрывает все входы, кроме keptTokenHash
  updateAccount(id: string, data: Prisma.AccountUpdateInput, keptTokenHash?: string) {
    return this.prisma.$transaction([
      this.prisma.account.update({ where: { id }, data }),
      this.prisma.session.deleteMany({
        where: { accountId: id, ...(keptTokenHash && { tokenHash: { not: keptTokenHash } }) },
      }),
    ]);
  }
}

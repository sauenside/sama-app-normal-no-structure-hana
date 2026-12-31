import { Injectable } from "@nestjs/common";
import { PICTURE_REF } from "@/modules/picture";
import { POSITION_ASC, PrismaService, toNextPosition, type DatabaseClient, type Prisma } from "@/shared/database";
import { toStableOrderBy } from "@/shared/pagination";

type BusinessPage = {
  skip: number;
  take: number;
};

const WITH_PICTURES = { logo: PICTURE_REF, cover: PICTURE_REF } satisfies Prisma.BusinessInclude;

@Injectable()
export class BusinessRepository {
  constructor(private readonly prisma: PrismaService) {}

  transaction<T>(callback: (client: DatabaseClient) => Promise<T>) {
    return this.prisma.$transaction(callback);
  }

  findPage(page: BusinessPage) {
    return this.prisma.$transaction([
      this.prisma.business.findMany({ include: WITH_PICTURES, orderBy: toStableOrderBy(POSITION_ASC), ...page }),
      this.prisma.business.count(),
    ]);
  }

  findVisible() {
    return this.prisma.business.findMany({
      where: { isEnabled: true },
      include: WITH_PICTURES,
      orderBy: toStableOrderBy(POSITION_ASC),
    });
  }

  findById(id: string) {
    return this.prisma.business.findUnique({ where: { id }, include: WITH_PICTURES });
  }

  findFlags(ids: string[], client: DatabaseClient) {
    return client.business.findMany({ where: { id: { in: ids } }, select: { id: true, isDefault: true } });
  }

  async hasDefault() {
    return (await this.prisma.business.count({ where: { isDefault: true } })) > 0;
  }

  async getNextPosition() {
    const { _max } = await this.prisma.business.aggregate({ _max: { position: true } });
    return toNextPosition(_max.position);
  }

  async create(data: Prisma.BusinessUncheckedCreateInput) {
    const creating = this.prisma.business.create({ data, include: WITH_PICTURES });
    if (!data.isDefault) return creating;
    const [, business] = await this.prisma.$transaction([this.clearDefault(), creating]);
    return business;
  }

  async update(id: string, data: Prisma.BusinessUncheckedUpdateInput) {
    const updating = this.prisma.business.update({ where: { id }, data, include: WITH_PICTURES });
    if (!data.isDefault) return updating;
    const [, business] = await this.prisma.$transaction([this.clearDefault(id), updating]);
    return business;
  }

  updateMany(ids: string[], data: Prisma.BusinessUpdateManyMutationInput, client: DatabaseClient) {
    return client.business.updateMany({ where: { id: { in: ids } }, data });
  }

  deleteMany(ids: string[], client: DatabaseClient) {
    return client.business.deleteMany({ where: { id: { in: ids } } });
  }

  // Филиал по умолчанию один: прежний перестаёт им быть
  private clearDefault(exceptId?: string) {
    return this.prisma.business.updateMany({
      where: { isDefault: true, id: { not: exceptId } },
      data: { isDefault: false },
    });
  }
}

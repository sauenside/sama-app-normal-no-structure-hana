import { Injectable } from "@nestjs/common";
import { PictureStatus, PrismaService, type DatabaseClient } from "@/shared/database";

@Injectable()
export class PictureRepository {
  constructor(private readonly prisma: PrismaService) {}

  transaction<T>(callback: (client: DatabaseClient) => Promise<T>) {
    return this.prisma.$transaction(callback);
  }

  create(data: { key: string; contentType: string; width: number; height: number }) {
    return this.prisma.picture.create({ data });
  }

  findById(id: string, client: DatabaseClient = this.prisma) {
    return client.picture.findUnique({ where: { id } });
  }

  countReady(ids: string[]) {
    return this.prisma.picture.count({ where: { id: { in: ids }, status: PictureStatus.READY } });
  }

  findWithUsage(id: string, client: DatabaseClient = this.prisma) {
    return client.picture.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            categories: true,
            promotions: true,
            components: true,
            products: true,
            posts: true,
            businessLogos: true,
            businessCovers: true,
          },
        },
      },
    });
  }

  markReady(id: string, size: number) {
    return this.prisma.picture.update({ where: { id }, data: { status: PictureStatus.READY, size } });
  }

  delete(id: string, client: DatabaseClient = this.prisma) {
    return client.picture.delete({ where: { id } });
  }
}

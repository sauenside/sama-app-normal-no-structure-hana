import type { Prisma } from "./generated/client";

// Обычное соединение или открытая транзакция
export type DatabaseClient = Prisma.TransactionClient;

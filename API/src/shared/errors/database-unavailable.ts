import { Prisma } from "../database/generated/client";

// Нет соединения, соединение оборвалось, нет свободного соединения, транзакция не успела начаться или закончиться
const UNAVAILABLE_CODES = ["P1001", "P1002", "P1008", "P1017", "P2024", "P2028"];

// У запроса через $queryRaw код всегда P2010, настоящая причина лежит в ошибке драйвера
const UNAVAILABLE_KINDS = ["DatabaseNotReachable", "ConnectionClosed", "SocketTimeout"];

// Часть обрывов драйвер pg отдаёт обычной ошибкой без кода
const UNAVAILABLE_MESSAGE = /^(connection terminated|timeout exceeded when trying to connect)/i;

export const getDriverErrorKind = ({ meta }: Prisma.PrismaClientKnownRequestError) =>
  (meta?.driverAdapterError as { cause?: { kind?: string } } | undefined)?.cause?.kind;

// Связи с базой нет: запрос верный, его можно повторить позже
export const isDatabaseUnavailable = (error: unknown) => {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    return UNAVAILABLE_CODES.includes(error.code) || UNAVAILABLE_KINDS.includes(getDriverErrorKind(error) ?? "");
  }
  return error instanceof Error && UNAVAILABLE_MESSAGE.test(error.message);
};

// Коротко для журнала: текст ошибки Prisma бывает пустым
export const getDatabaseErrorReason = (error: unknown) => {
  const kind = error instanceof Prisma.PrismaClientKnownRequestError && getDriverErrorKind(error);
  return kind || (error instanceof Error ? error.message : String(error));
};

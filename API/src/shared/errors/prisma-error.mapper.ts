import { Prisma } from "../database/generated/client";
import { AppError } from "./app-error";
import { getDriverErrorKind, isDatabaseUnavailable } from "./database-unavailable";

// Нарушение ограничения в запросе через $executeRaw приходит с общим кодом P2010
const CODE_BY_DRIVER_KIND: Partial<Record<string, string>> = {
  UniqueConstraintViolation: "P2002",
  ForeignKeyConstraintViolation: "P2003",
};

export const mapPrismaError = (error: unknown): AppError | null => {
  if (isDatabaseUnavailable(error)) return AppError.serviceUnavailable("database unavailable");
  if (!(error instanceof Prisma.PrismaClientKnownRequestError)) return null;

  switch (CODE_BY_DRIVER_KIND[getDriverErrorKind(error) ?? ""] ?? error.code) {
    case "P2002": {
      const target = error.meta?.target;
      const fields = Array.isArray(target) ? target.join(", ") : typeof target === "string" ? target : "";
      return AppError.conflict(fields ? `record already exists, unique fields: ${fields}` : "record already exists");
    }
    case "P2025":
      return AppError.notFound();
    case "P2003":
      return AppError.conflict("related records prevent this action");
    default:
      return null;
  }
};

import { z } from "zod";

// Предел сверху: argon2 на очень длинной строке надолго занял бы сервер
export const PASSWORD_MAX_LENGTH = 128;

export const newPasswordSchema = z.string().min(8).max(PASSWORD_MAX_LENGTH);

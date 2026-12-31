import { z } from "zod";

// Кто вошёл в панель
export const accountSchema = z.object({ name: z.string() });

export type Account = z.infer<typeof accountSchema>;

export type Credentials = { name: string; password: string };

export type PasswordChange = { currentPassword: string; newPassword: string };

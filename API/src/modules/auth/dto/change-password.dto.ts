import { z } from "zod";
import { createZodDto } from "@/shared/zod";
import { newPasswordSchema, PASSWORD_MAX_LENGTH } from "./password.schema";

const changePasswordSchema = z.strictObject({
  currentPassword: z.string().min(1).max(PASSWORD_MAX_LENGTH),
  newPassword: newPasswordSchema,
});

export class ChangePasswordDto extends createZodDto(changePasswordSchema) {}

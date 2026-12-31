import { z } from "zod";
import { createZodDto } from "@/shared/zod";
import { accountNameSchema } from "./account-name.schema";
import { PASSWORD_MAX_LENGTH } from "./password.schema";

const loginSchema = z.strictObject({
  name: accountNameSchema,
  password: z.string().min(1).max(PASSWORD_MAX_LENGTH),
});

export class LoginDto extends createZodDto(loginSchema) {}

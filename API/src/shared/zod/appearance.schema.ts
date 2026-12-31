import { z } from "zod";

export const colorSchema = z
  .string()
  .regex(/^#[0-9a-f]{6}$/i, { message: "expected: #rrggbb" })
  .toLowerCase();

export const emojiSchema = z.string().trim().min(1).max(16).nullable().optional();

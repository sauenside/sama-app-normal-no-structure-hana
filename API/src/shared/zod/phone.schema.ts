import { z } from "zod";

// Номер в любой привычной записи: «+7 700 111 22 33», «8 (727) 123-45-67»
export const phoneSchema = z
  .string()
  .trim()
  .regex(/^\+?[\d\s()-]{5,25}$/, { message: "expected phone number" });

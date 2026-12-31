import { z } from "zod";
import { idSchema } from "@/shared/dto";
import { localizedShape } from "@/shared/i18n";
import {
  createZodDto,
  descriptionSchema,
  nameSchema,
  optionalTextSchema,
  phoneSchema,
  positionSchema,
  urlSchema,
} from "@/shared/zod";
import { linksSchema } from "../business.links";
import { scheduleSchema } from "../business.schedule";

const PHONES_MAX = 10;

export const createBusinessSchema = z.strictObject({
  ...localizedShape("name", nameSchema),
  ...localizedShape("description", descriptionSchema),
  logoId: idSchema.nullable().optional(),
  coverId: idSchema.nullable().optional(),
  phones: z.array(phoneSchema).max(PHONES_MAX).optional(),
  email: z.email().max(100).nullable().optional(),
  links: linksSchema.optional(),
  ...localizedShape("address", optionalTextSchema(200)),
  mapUrl: urlSchema.nullable().optional(),
  siteUrl: urlSchema.nullable().optional(),
  schedule: scheduleSchema.optional(),
  serviceCharge: z.number().int().min(1).max(100).nullable().optional(),
  showServiceCharge: z.boolean().optional(),
  // Столько символов допускает сам Wi-Fi
  wifiName: optionalTextSchema(32),
  wifiPassword: optionalTextSchema(63),
  // Первый филиал становится таким сам
  isDefault: z.boolean().optional(),
  isEnabled: z.boolean().optional(),
  // Без позиции филиал встаёт последним
  position: positionSchema.optional(),
});

export class CreateBusinessDto extends createZodDto(createBusinessSchema) {}

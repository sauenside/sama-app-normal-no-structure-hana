import { z } from "zod";
import { createZodDto, slugSchema } from "../zod";
import { idSchema } from "./id-param.dto";

// Страница на сайте знает только адрес из своей ссылки, а корзина и QR-код только id: подходит и то, и другое
const keyParamSchema = z.object({ key: z.union([idSchema, slugSchema]) });

export class KeyParamDto extends createZodDto(keyParamSchema) {}

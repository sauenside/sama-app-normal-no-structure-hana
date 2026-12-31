import { z } from "zod";

// Только http и https: ссылка «javascript:…» на сайте выполнила бы чужой код
export const urlSchema = z.url({ protocol: /^https?$/, hostname: /\./, message: "expected url: https://…" }).max(500);

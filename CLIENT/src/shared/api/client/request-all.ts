import { z } from "zod";
import { request } from "./request";

// Больше API за один запрос не отдаёт
const PAGE_SIZE = "100";

// Весь список сразу, порция за порцией
export const requestAll = async <T>(path: string, itemSchema: z.ZodType<T>, params: Record<string, string>) => {
  const pageSchema = z.object({ items: z.array(itemSchema), nextCursor: z.string().nullable() });
  const items: T[] = [];
  let cursor: string | null = null;

  do {
    const page: z.infer<typeof pageSchema> = await request(path, pageSchema, {
      ...params,
      limit: PAGE_SIZE,
      ...(cursor && { cursor }),
    });
    items.push(...page.items);
    cursor = page.nextCursor;
  } while (cursor);

  return items;
};

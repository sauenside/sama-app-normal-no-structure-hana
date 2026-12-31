import { z } from "zod";

// Список без повторов по ключу: один компонент не может быть в составе дважды
export const uniqueListSchema = <Item extends Record<Key, string>, Key extends string>(
  item: z.ZodType<Item>,
  key: Key,
  max: number,
) =>
  z
    .array(item)
    .max(max)
    .superRefine((items, context) => {
      const seenKeys = new Set<string>();
      items.forEach((value, index) => {
        if (seenKeys.has(value[key])) context.addIssue({ code: "custom", path: [index, key], message: "repeated" });
        seenKeys.add(value[key]);
      });
    });

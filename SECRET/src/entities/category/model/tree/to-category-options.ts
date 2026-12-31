import type { CategoryRoot } from "../schemas";

// Дерево одним списком: корневая и сразу за ней её подкатегории
export const toCategoryOptions = (roots: CategoryRoot[]) =>
  roots.flatMap(({ children, ...root }) => [
    { ...root, parent: null },
    ...children.map((child) => ({ ...child, parent: root })),
  ]);

export type CategoryOption = ReturnType<typeof toCategoryOptions>[number];

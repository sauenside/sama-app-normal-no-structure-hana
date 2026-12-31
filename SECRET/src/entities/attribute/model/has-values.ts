import type { AttributeType } from "./schemas";

// У списка и цвета есть готовые значения, у числа и «да или нет» их вводят в самом продукте
export const hasValues = (type: AttributeType) => type === "LIST" || type === "COLOR";

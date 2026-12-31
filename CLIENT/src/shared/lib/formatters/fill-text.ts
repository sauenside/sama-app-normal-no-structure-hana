// fillText("с {from} до {until}", { from: "08:00", until: "12:00" }) → «с 08:00 до 12:00»
export const fillText = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key]);

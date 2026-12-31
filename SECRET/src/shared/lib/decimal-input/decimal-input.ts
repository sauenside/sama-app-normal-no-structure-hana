// Не больше 9 цифр до запятой и после неё
const DECIMAL_PATTERN = /^-?\d{1,9}([.,]\d{1,9})?$/;

export const isDecimal = (text: string) => DECIMAL_PATTERN.test(text.trim());

// Число из API → текст поля: 1.5 → «1,5», null → пусто
export const toDecimalInput = (value: number | null) => (value === null ? "" : String(value).replace(".", ","));

// Текст поля → число, запятая и точка равны; пусто → null
export const fromDecimalInput = (text: string) =>
  text.trim() === "" ? null : Number(text.trim().replace(",", "."));

// Тексты в коде пишутся с маленькой буквы, на экране первая заглавная: «меню» → «Меню».
// [...text] делит по символам, поэтому эмодзи в начале названия не ломается
export const formatText = (text: string) => {
  const [first = "", ...rest] = text;
  return first.toLocaleUpperCase() + rest.join("");
};

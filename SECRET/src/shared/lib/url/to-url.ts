// Ссылку можно ввести без начала: «instagram.com/milady» → «https://instagram.com/milady», пусто → пусто
export const toUrl = (value: string) => {
  const text = value.trim();
  return text === "" || /^[a-z]+:/i.test(text) ? text : `https://${text}`;
};

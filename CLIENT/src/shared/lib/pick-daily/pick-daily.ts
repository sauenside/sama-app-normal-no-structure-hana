// Число из строки: одинаковое для той же строки, для похожих совсем разное
const toHash = (text: string) =>
  [...text].reduce((hash, letter) => Math.imul(hash ^ letter.charCodeAt(0), 16777619), 2166136261);

// Несколько записей вперемешку. Весь день одни и те же, завтра другие: иначе при каждом открытии
// и при смене языка набор прыгал бы
export const pickDaily = <T extends { id: string }>(items: T[], count: number) => {
  const today = new Date().toISOString().slice(0, 10);

  return items
    .map((item) => ({ item, order: toHash(item.id + today) }))
    .sort((first, second) => first.order - second.order)
    .slice(0, count)
    .map(({ item }) => item);
};

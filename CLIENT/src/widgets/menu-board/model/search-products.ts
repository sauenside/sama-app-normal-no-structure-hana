import type { ProductListItem } from "@/entities/product";

// «флёт», «флэт» и «флет» покупатели пишут одинаково часто
const normalize = (text: string) => text.toLowerCase().replace(/[ёэ]/g, "е");

// Без окончания: «футболка» найдёт категорию «футболки», «donuts» — «donut». Короткие слова не трогаем
const toStem = (word: string) => (word.length > 4 ? word.replace(/([аеиоуыюяьй]+|s)$/, "") : word);

// Ищет по названию продукта, категории, подкатегории и меткам на всех языках:
// «футболка» находит и на английской странице. Слова в любом порядке: «уайт флет» найдёт «флэт уайт». Сначала те, у кого все слова в самом названии
export const searchProducts = (products: ProductListItem[], search: string) => {
  const words = normalize(search).split(/\s+/).filter(Boolean).map(toStem);
  const hasWords = (text: string) => words.every((word) => normalize(text).includes(word));

  const found = products.filter(({ searchName, searchKeywords }) => hasWords(`${searchName} ${searchKeywords}`));
  return [
    ...found.filter(({ searchName }) => hasWords(searchName)),
    ...found.filter(({ searchName }) => !hasWords(searchName)),
  ];
};

// Сколько цветов --tone-… в tokens.css
const TONE_COUNT = 5;

// Спокойный цвет для блока без фото. Соседние номера дают разные цвета
export const getTone = (index: number) => `var(--tone-${index % TONE_COUNT})`;

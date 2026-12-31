const LIGHT_TEXT = "#ffffff";
const DARK_TEXT = "#000000";

// Ярче этого порога чёрный текст контрастнее белого (формула контраста WCAG)
const BRIGHT_FROM = 0.179;

// Вклад красного, зелёного и синего в яркость, которую видит глаз
const CHANNEL_WEIGHTS = [0.2126, 0.7152, 0.0722];

const toLinear = (channel: number) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);

// Чёрный или белый: что лучше читается на фоне #rrggbb
export const getTextColor = (background: string) => {
  const brightness = CHANNEL_WEIGHTS.reduce(
    (sum, weight, index) =>
      sum + weight * toLinear(Number.parseInt(background.slice(1 + index * 2, 3 + index * 2), 16) / 255),
    0,
  );
  return brightness > BRIGHT_FROM ? DARK_TEXT : LIGHT_TEXT;
};

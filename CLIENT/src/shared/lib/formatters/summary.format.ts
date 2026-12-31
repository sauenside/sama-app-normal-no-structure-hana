import { formatText } from "./text.format";

// Длиннее Google и WhatsApp не показывают
const MAX_LENGTH = 200;

// Описание страницы одной строкой: между абзацами запятая, если там не было своего знака.
// Длинное обрезаем по слову: «двойной эспрессо с тонким…»
export const formatSummary = (text: string) => {
  const joined = text.trim().replace(/([^\s.,:;!?…])\s*\n\s*/g, "$1, ");
  const line = formatText(joined.replace(/\s+/g, " "));
  if (line.length <= MAX_LENGTH) return line;
  return `${line.slice(0, MAX_LENGTH).replace(/[\s,.:;]*\s\S*$/, "")}…`;
};

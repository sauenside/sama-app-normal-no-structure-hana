import { Inter } from "next/font/google";
import localFont from "next/font/local";

// Шрифт отдаётся с нашего сервера; cyrillic-ext — казахские буквы.
// Без preload: у iPhone и Mac свой системный шрифт, им этот скачивать незачем
const inter = Inter({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-inter",
  preload: false,
});

// Тот же Inter, но только знаки ₸, ₽ и ₺: в самом Inter ради них скачивался бы отдельный файл на 83 КБ
const currency = localFont({
  src: "./currency.woff2",
  weight: "100 900",
  variable: "--font-currency",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20B8, U+20BA, U+20BD" }],
});

// Переменные шрифтов для html, сам список шрифтов в tokens.css
export const FONT_CLASS = `${currency.variable} ${inter.variable}`;

import { isUrl, toUrl } from "@/shared/lib/url";

// Введённый текст → ссылка для кода, null — это ещё не ссылка.
// Русские буквы в адресе часть камер читает неверно, поэтому в коде адрес такой, каким его отправляет браузер
export const toQrLink = (value: string) => {
  const url = toUrl(value);
  if (!URL.canParse(url)) return null;
  const { href } = new URL(url);
  return isUrl(href) ? href : null;
};

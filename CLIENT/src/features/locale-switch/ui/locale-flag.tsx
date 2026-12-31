import { LOCALE_LABEL, type Locale } from "@/shared/config/locale";
import en from "./flags/en.svg";
import kk from "./flags/kk.svg";
import ru from "./flags/ru.svg";
import "./locale-flag.css";

// Картинки, а не эмодзи: на Windows вместо эмодзи-флагов видны буквы
const FLAG: Record<Locale, { src: string }> = { kk, ru, en };

export const LocaleFlag = ({ locale }: { locale: Locale }) => (
  <img className="locale-flag" src={FLAG[locale].src} alt={LOCALE_LABEL[locale]} />
);

import clsx from "clsx";
import type { NameAnimation } from "@/shared/config/name-animation";
import "./animated-text.css";

// Здесь буквы двигаются по очереди, в остальных анимациях весь текст сразу
const LETTER_ANIMATIONS: readonly NameAnimation[] = ["WAVE", "BOUNCE", "FLIP", "TYPING", "FOG"];

// На сколько секунд буква отстаёт от соседней
const LETTER_DELAY = 0.07;

// Не по символам: эмодзи и буква с ударением состоят из нескольких
const toLetters = (text: string) => Array.from(new Intl.Segmenter().segment(text), ({ segment }) => segment);

// Текст в одну строку с анимацией. Такой же файл и стили есть в админке: там это пример в настройках
export const AnimatedText = ({ animation, children }: { animation: NameAnimation; children: string }) => (
  <div className={clsx("animated-text", `is-${animation.toLowerCase()}`)}>
    {LETTER_ANIMATIONS.includes(animation)
      ? toLetters(children).map((letter, index) => (
          <div key={index} className="animated-letter" style={{ animationDelay: `${index * LETTER_DELAY}s` }}>
            {letter}
          </div>
        ))
      : children}
  </div>
);

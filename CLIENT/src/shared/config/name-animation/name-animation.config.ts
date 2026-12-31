// Как двигается название компании в шапке сайта, выбирают в настройках
export const NAME_ANIMATIONS = [
  "NONE",
  "WAVE",
  "BOUNCE",
  "FLIP",
  "TYPING",
  "FOG",
  "BREATHING",
  "HEARTBEAT",
  "FLOATING",
  "SWING",
  "JELLY",
  "SPIN",
  "SHINE",
  "GRADIENT",
  "FLICKER",
] as const;

export type NameAnimation = (typeof NAME_ANIMATIONS)[number];

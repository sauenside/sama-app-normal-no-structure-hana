// В устройстве включено «уменьшить движение»: прокручиваем сразу, без плавности
export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

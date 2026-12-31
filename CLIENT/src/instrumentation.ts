import { keepWarm } from "@/features/warm-up";

// Next вызывает один раз при запуске сервера
export const register = () => keepWarm();

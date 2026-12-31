import { getBusinesses } from "@/entities/business";
import { getCategories } from "@/entities/category";
import { getPosts } from "@/entities/post";
import { getProducts } from "@/entities/product";
import { getPromotions } from "@/entities/promotion";
import { getReviews } from "@/entities/review";
import { getSettings } from "@/entities/settings";
import { getVacancies } from "@/entities/vacancy";

// Чаще, чем память сайта устаревает (remember)
const PERIOD = 5 * 60_000;
// Сайт запускается быстрее API, поэтому первые разы тот может ещё не отвечать
const RETRY_DELAY = 3_000;

const LOCALE_LISTS = [getBusinesses, getCategories, getProducts, getPromotions, getPosts, getVacancies];

// Языки по очереди, чтобы не занимать базу всеми списками сразу
const warmUp = async () => {
  const { enabledLocales } = await getSettings();
  await getReviews();
  for (const locale of enabledLocales) await Promise.all(LOCALE_LISTS.map((getList) => getList(locale)));
};

// Списки всегда лежат в памяти сайта: первый посетитель после запуска или ночи не ждёт базу.
// Не загрузилось — пробуем, пока API не ответит, а пишем об этом один раз
export const keepWarm = (isRetry = false) => {
  warmUp().then(
    () => setTimeout(keepWarm, PERIOD),
    (error: unknown) => {
      if (!isRetry) console.warn(`waiting for api: ${String(error)}`);
      setTimeout(keepWarm, RETRY_DELAY, true);
    },
  );
};

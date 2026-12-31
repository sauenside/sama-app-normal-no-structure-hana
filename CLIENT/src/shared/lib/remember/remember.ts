// Моложе минуты отдаём сразу. Правки админа минуту не ждут: после них API зовёт forgetAll
const FRESH = 60_000;
// До десяти минут отдаём тоже сразу, а новое грузим в фоне. Старше ждём свежего:
// утром покупатель не должен увидеть вчерашнее наличие
const USABLE = 10 * 60_000;

// Адреса придумывает посетитель, поэтому память не должна расти без конца
const MAX_ENTRIES = 5000;

type Entry = { value: unknown; loadedAt: number };

type Memory = { entries: Map<string, Entry>; loadings: Map<string, Promise<unknown>> };

// Next собирает страницы, proxy и instrumentation отдельно, у каждой части была бы своя память.
// Одна на весь сервер лежит в globalThis
const shared: typeof globalThis & { siteMemory?: Memory } = globalThis;
const { entries, loadings } = (shared.siteMemory ??= { entries: new Map(), loadings: new Map() });

const save = (key: string, value: unknown) => {
  entries.set(key, { value, loadedAt: Date.now() });
  const [oldestKey] = entries.keys();
  if (entries.size > MAX_ENTRIES) entries.delete(oldestKey);
};

// Одновременные посетители ждут одну загрузку, а не запускают каждый свою
const loadOnce = <T>(key: string, load: () => Promise<T>) => {
  const loading: Promise<T> =
    (loadings.get(key) as Promise<T> | undefined) ??
    load()
      .then((value) => {
        // Пока грузили, админ что-то поменял: ответ мог устареть, не запоминаем
        if (loadings.get(key) === loading) save(key, value);
        return value;
      })
      .finally(() => {
        if (loadings.get(key) === loading) loadings.delete(key);
      });
  loadings.set(key, loading);
  return loading;
};

// Всё известное считаем старым: следующий посетитель дождётся свежего. Не удаляем: пригодится, если API не ответит
export const forgetAll = () => {
  loadings.clear();
  entries.forEach((entry) => {
    entry.loadedAt = 0;
  });
};

// Ответ API в памяти сервера Next. Если API не отвечает, сайт работает на последнем известном ответе
export const remember = async <T>(key: string, load: () => Promise<T>): Promise<T> => {
  const entry = entries.get(key);
  if (!entry) return loadOnce(key, load);

  const known = entry.value as T;
  const age = Date.now() - entry.loadedAt;
  if (age < FRESH) return known;

  const loading = loadOnce(key, load).catch(() => known);
  return age < USABLE ? known : loading;
};

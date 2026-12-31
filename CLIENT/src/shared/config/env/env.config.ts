export const env = {
  // Адрес API для сервера Next: страницы собираются на сервере, браузер туда не ходит
  apiOrigin: process.env.API_ORIGIN ?? "http://localhost:5000",
  // С этим ключом API сообщает, что админ что-то поменял; тот же, что в .env сервера API
  refreshKey: process.env.SITE_REFRESH_KEY,
  // Политика конфиденциальности на сайте проекта, одна на все магазины. Не задана — ссылки в форме отзыва нет
  privacyUrl: process.env.PRIVACY_URL,
};

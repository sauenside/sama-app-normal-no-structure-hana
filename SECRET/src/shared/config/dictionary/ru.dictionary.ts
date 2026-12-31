import type { PluralForms } from "@/shared/lib/formatters";

// Тексты, общие для всей панели; тексты сущности лежат в её папке dictionary.
// Русский задаёт набор ключей, остальные языки обязаны его повторить.
// Слова в фигурных скобках подставляет fillText
export const ru = {
  // Ключи те же, что в ROUTES: названия страниц, пункты меню слева и вкладка браузера
  pages: {
    menu: "меню",
    categories: "категории",
    categoryNew: "новая категория",
    subcategoryNew: "новая подкатегория",
    category: "редактирование категории",
    products: "продукты",
    productNew: "новый продукт",
    product: "редактирование продукта",
    attributes: "атрибуты",
    attributeNew: "новый атрибут",
    attribute: "редактирование атрибута",
    modifiers: "модификаторы",
    modifierNew: "новый модификатор",
    modifier: "редактирование модификатора",
    components: "компоненты",
    componentNew: "новый компонент",
    component: "редактирование компонента",
    labels: "метки",
    labelNew: "новая метка",
    label: "редактирование метки",
    promotions: "акции",
    promotionNew: "новая акция",
    promotion: "редактирование акции",
    posts: "публикации",
    postNew: "новая публикация",
    post: "редактирование публикации",
    businesses: "филиалы",
    businessNew: "новый филиал",
    business: "редактирование филиала",
    vacancies: "вакансии",
    vacancyNew: "новая вакансия",
    vacancy: "редактирование вакансии",
    reviews: "отзывы",
    review: "отзыв",
    settings: "настройки",
    login: "вход",
    notFound: "страница не найдена",
  },

  // Разделы меню слева
  sections: {
    catalog: "каталог",
    configuration: "характеристики и состав",
    marketing: "контент и маркетинг",
    business: "бизнес",
    system: "система",
  },

  save: "сохранить",
  create: "создать",
  add: "добавить",
  edit: "редактировать",
  remove: "удалить",
  cancel: "отмена",
  yes: "да",
  no: "нет",
  all: "все",
  unset: "не указано",
  nameless: "без названия",
  nowhere: "нигде",
  notFound: "ничего не найдено",

  // Уведомления
  saved: "изменения в {name} сохранены",
  notSaved: "не сохранено",
  checkFields: "проверьте поля",
  notLoaded: "не удалось загрузить данные",

  leave: {
    title: "есть несохранённые изменения",
    text: "если уйти, они пропадут",
    leave: "уйти",
    stay: "остаться",
  },

  tabs: {
    main: "основное",
    appearance: "оформление",
    terms: "условия",
    contacts: "контакты",
    visibility: "видимость",
    info: "информация",
  },

  fields: {
    name: "название",
    description: "описание",
    note: "заметка",
    position: "позиция",
    slug: "адрес slug",
    emoji: "эмодзи",
    picture: "картинка",
    phone: "телефон",
    status: "статус",
    createdAt: "создано",
    updatedAt: "изменено",
  },
  ownNote: "заметка для себя",
  ownEmoji: "свой эмодзи",
  noName: "нет названия",
  localeDisabled: "выключен на сайте",

  // Правила полей: их же показываем, когда поле отклоняет сервер
  rules: {
    invalid: "проверьте значение",
    nameRequired: "введите название хотя бы на одном языке",
    tooLong: "не длиннее {count} символов",
    tooManyDigits: "целое число, не длиннее {count} цифр",
    tooMany: "не больше {count}",
    slugRequired: "введите адрес",
    slugPattern: "только латиница в нижнем регистре, цифры и дефис между словами",
    position: "целое число от 1",
    phoneRequired: "введите телефон",
    phone: "только цифры, пробелы, скобки и дефис, от 5 символов",
    time: "укажите часы и минуты",
    timePair: "укажите и начало, и конец",
    date: "укажите дату и время полностью",
    pictureNotFound: "картинка не найдена или не загрузилась, загрузите её заново",
  },

  // Ключи — коды ошибок из ответа API
  errors: {
    BAD_REQUEST: "сервер не принял запрос, обновите страницу и попробуйте ещё раз",
    VALIDATION_ERROR: "проверьте заполнение полей",
    UNAUTHORIZED: "сессия закончилась, войдите заново",
    FORBIDDEN: "недостаточно прав для этого действия",
    ORIGIN_NOT_ALLOWED: "сервер отклонил запрос с этого адреса",
    NOT_FOUND: "запись не найдена, возможно, её уже удалили",
    ROUTE_NOT_FOUND: "сервер не знает такого запроса, обновите страницу и попробуйте ещё раз",
    CONFLICT: "действие противоречит другим данным",
    REQUEST_TIMEOUT: "сервер не ответил вовремя, попробуйте ещё раз",
    PAYLOAD_TOO_LARGE: "слишком большой запрос",
    TOO_MANY_REQUESTS: "слишком много запросов, подождите минуту",
    INTERNAL_ERROR: "ошибка на сервере, попробуйте позже",
    SERVICE_UNAVAILABLE: "сервер временно недоступен, попробуйте позже",
  },
  unknownError: "не удалось выполнить запрос, попробуйте ещё раз",
  networkError: "нет связи с сервером, проверьте интернет и попробуйте ещё раз",

  // Запись можно открыть, она видна серой или скрыта
  visibility: {
    available: "доступна",
    unavailable: "недоступна",
    hidden: "скрыта",
  },
  // Запись можно только показать или скрыть
  display: {
    visible: "показан",
    hidden: "скрыт",
  },
  showToCustomers: "показывать покупателям",
  showInCatalog: "показывать в каталоге",
  showInCatalogHint: "если выключить, запись полностью исчезнет для покупателей",
  openable: "доступна для перехода",
  openableHint: "если выключить, покупатели увидят запись серой с пометкой «Закрыта», но не смогут её открыть",
  nowForCustomers: "сейчас для покупателей:",
  hiddenByParent: "скрыта через родителя",

  table: {
    notFoundHint: "измените запрос или сбросьте фильтры",
    reset: "сбросить всё",
    loadingMore: "загружаем ещё…",
    found: "найдено: {count}",
    search: "поиск: {text}",
  },
  filters: "фильтры",
  resetFilters: "сбросить фильтры",
  sortBy: "сортировать по",
  ascending: "по возрастанию",
  descending: "по убыванию",
  sort: {
    position: "позиция",
    name: "название",
    updatedAt: "дата изменения",
    createdAt: "дата создания",
  },

  actions: {
    title: "действия",
    titleCount: "действия: {count}",
    selected: "выбрано: {items}",
    singleOnly: "одну запись",
    showInCatalog: "показать в каталоге",
    showInCatalogDone: "показано в каталоге",
    hideFromCatalog: "скрыть из каталога",
    hideFromCatalogDone: "скрыто из каталога",
    open: "открыть доступ",
    openDone: "доступ открыт",
    close: "закрыть доступ",
    closeDone: "доступ закрыт",
    show: "показать покупателям",
    showDone: "показано",
    hide: "скрыть от покупателей",
    hideDone: "скрыто",
    failed: "не выполнено",
    notDeletable: "нельзя удалить",
    notDeletableCount: "нельзя удалить {count} из {total}",
    andMore: "{list} и ещё {count}",
    deselect: "снять с них выделение",
    clear: "снять выделение",
    remove: "удалить…",
    removeQuestion: "удалить {items}?",
    removeCount: "удалить {count}",
    removeDone: "удалено",
  },

  // Свои, а не из Intl: Chrome не знает казахских месяцев и пишет «M12»
  months: ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"],

  errorPage: {
    title: "страница не открылась",
    text: "произошла ошибка, попробуйте открыть страницу ещё раз",
    retry: "попробовать ещё раз",
  },
  notFoundPage: {
    text: "адрес неверный или страницу удалили",
    action: "к категориям",
  },
};

export type CommonDictionary = typeof ru;

// «категория, категории, категорий» и «категорию, категории, категорий»: сколько чего и удалить сколько чего
export type Nouns = { nominative: PluralForms; accusative: PluralForms };

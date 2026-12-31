import type { Nouns } from "@/shared/config/dictionary";
import type { PluralForms } from "@/shared/lib/formatters";

const nouns: Nouns = {
  nominative: { one: "категория", few: "категории", other: "категорий" },
  accusative: { one: "категорию", few: "категории", other: "категорий" },
};

const subcategoryNouns: PluralForms = { one: "подкатегория", few: "подкатегории", other: "подкатегорий" };

export const ru = {
  nouns,
  subcategoryNouns,
  total: "категорий",
  rootsTotal: "корневых",
  subcategoriesTotal: "подкатегорий",
  productsTotal: "продуктов",
  empty: {
    title: "категорий пока нет",
    text: "создайте первую категорию, подкатегории можно будет добавить в неё через «Действия»",
  },
  create: "создать категорию",
  created: "категория {name} создана",
  subcategoryCreated: "подкатегория {name} создана",
  searchPlaceholder: "поиск по названию на любом языке",
  deleteRule: "удалить можно только категории без подкатегорий и продуктов",
  addSubcategory: "добавить подкатегорию",
  singleRootOnly: "одну корневую",

  tabs: {
    placement: "размещение",
  },
  sort: {
    products: "количество продуктов",
  },
  filter: {
    allLevels: "все уровни",
    rootsOnly: "только корневые",
    anyMedia: "любое",
    noMedia: "без оформления",
    withProducts: "с продуктами",
    withoutProducts: "без продуктов",
  },

  root: "корневая категория",
  subcategoryOf: "подкатегория в {name}",
  namePlaceholder: "например, молочные продукты",
  descriptionPlaceholder: "коротко о том, что лежит в категории",
  pictureHint: "квадрат от 512 px",

  parent: "родитель",
  noParent: "нет, корневая",
  parentLocked: "корневая, в ней {items}, поэтому перенести её нельзя",
  parentHidden: "родитель {name} скрыт, поэтому покупатели не увидят и эту категорию",

  noAttributes: "атрибутов пока нет, создайте их в разделе «Атрибуты»",
  attributesHint: "эти характеристики заполняют у продуктов категории и всех её подкатегорий",
  parentAttributesHint: "атрибуты категории {name} уже действуют, здесь можно добавить свои",

  picker: {
    label: "выберите категорию",
    search: "найти категорию",
    empty: "категорий пока нет, сначала создайте хотя бы одну",
  },

  // Страница «меню»
  board: {
    subcategories: "подкатегории",
    product: "продукт",
    vertical: "вертикальная",
    horizontal: "горизонтальная",
    changeOrder: "изменить порядок",
    saveOrder: "сохранить порядок",
    orderSaved: "новый порядок сохранён",
    empty: "категорий пока нет, создайте первую",
    notLoaded: "не удалось загрузить меню, обновите страницу",
    productsNotLoaded: "не удалось загрузить продукты, обновите страницу",
  },

  rules: {
    // Только сервер знает, есть ли такой родитель и такой атрибут
    parent: "родитель не найден, выберите другой",
    attributes: "атрибут не найден, возможно, его уже удалили",
  },
  errors: {
    CATEGORY_NOT_FOUND: "категория не найдена, возможно, её уже удалили",
    CATEGORY_DEPTH_EXCEEDED:
      "уровней только два: подкатегорию нельзя сделать родителем, а категорию с подкатегориями нельзя сделать подкатегорией",
    CATEGORY_HAS_CHILDREN: "нельзя удалить: в категории есть подкатегории, обновите список и проверьте выбор",
    CATEGORY_HAS_PRODUCTS: "нельзя удалить: в категории есть продукты, сначала перенесите или удалите их",
    PICTURE_NOT_FOUND: "картинка не найдена, загрузите её заново",
  },
};

export type CategoryDictionary = typeof ru;

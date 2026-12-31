import type { CategoryDictionary } from "./ru.dictionary";

export const en: CategoryDictionary = {
  nouns: {
    nominative: { one: "category", other: "categories" },
    accusative: { one: "category", other: "categories" },
  },
  subcategoryNouns: { one: "subcategory", other: "subcategories" },
  total: "categories",
  rootsTotal: "top level",
  subcategoriesTotal: "subcategories",
  productsTotal: "products",
  empty: {
    title: "no categories yet",
    text: "create the first category, subcategories can be added to it through «Actions»",
  },
  create: "create category",
  created: "category {name} created",
  subcategoryCreated: "subcategory {name} created",
  searchPlaceholder: "search by name in any language",
  deleteRule: "only categories without subcategories and products can be deleted",
  addSubcategory: "add subcategory",
  singleRootOnly: "one top level category",

  tabs: {
    placement: "placement",
  },
  sort: {
    products: "number of products",
  },
  filter: {
    allLevels: "all levels",
    rootsOnly: "top level only",
    anyMedia: "any",
    noMedia: "no appearance",
    withProducts: "with products",
    withoutProducts: "without products",
  },

  root: "top level category",
  subcategoryOf: "subcategory of {name}",
  namePlaceholder: "for example, dairy",
  descriptionPlaceholder: "a few words about what is in the category",
  pictureHint: "square, from 512 px",

  parent: "parent",
  noParent: "none, top level",
  parentLocked: "top level, it has {items}, so it cannot be moved",
  parentHidden: "parent {name} is hidden, so customers will not see this category either",

  noAttributes: "no attributes yet, create them in the «Attributes» section",
  attributesHint: "these characteristics are filled in for products of the category and all its subcategories",
  parentAttributesHint: "attributes of the category {name} already apply, here you can add your own",

  picker: {
    label: "choose a category",
    search: "find a category",
    empty: "no categories yet, create at least one first",
  },

  board: {
    subcategories: "subcategories",
    product: "product",
    vertical: "vertical",
    horizontal: "horizontal",
    changeOrder: "change order",
    saveOrder: "save order",
    orderSaved: "new order saved",
    empty: "no categories yet, create the first one",
    notLoaded: "could not load the menu, refresh the page",
    productsNotLoaded: "could not load products, refresh the page",
  },

  rules: {
    parent: "parent not found, choose another one",
    attributes: "attribute not found, it may have been deleted",
  },
  errors: {
    CATEGORY_NOT_FOUND: "category not found, it may have been deleted",
    CATEGORY_DEPTH_EXCEEDED:
      "there are only two levels: a subcategory cannot be a parent, and a category with subcategories cannot become a subcategory",
    CATEGORY_HAS_CHILDREN: "cannot delete: the category has subcategories, refresh the list and check your selection",
    CATEGORY_HAS_PRODUCTS: "cannot delete: the category has products, move or delete them first",
    PICTURE_NOT_FOUND: "picture not found, upload it again",
  },
};

import type { Nouns } from "@/shared/config/dictionary";

const nouns: Nouns = {
  nominative: { one: "компонент", few: "компонента", other: "компонентов" },
  accusative: { one: "компонент", few: "компонента", other: "компонентов" },
};

export const ru = {
  nouns,
  total: "компонентов",
  allergensTotal: "аллергенов",
  empty: {
    title: "компонентов пока нет",
    text: "создайте первый, например «молоко» или «хлопок»",
  },
  create: "создать компонент",
  created: "компонент {name} создан",
  searchPlaceholder: "поиск по названию и заметке",
  deleteRule: "сначала уберите из модификаторов",

  filter: {
    any: "не важно",
    allergensOnly: "только аллергены",
    withoutAllergens: "без аллергенов",
  },

  namePlaceholder: "например, молоко",
  notePlaceholder: "например, для кофе",
  noteHint: "покупатели её не видят, отличает «молоко» для кофе от «молоко» для выпечки",
  pictureHint: "квадрат от 512 px",

  allergen: "аллерген",
  allergenHint: "покупатель увидит предупреждение у всех продуктов с этим компонентом",
  allergenHidden: "покупатели не увидят этот аллерген",
  showHint: "если выключить, компонент исчезнет из состава продуктов",

  picker: {
    none: "без компонента",
    search: "найти компонент",
  },

  errors: {
    COMPONENT_NOT_FOUND: "компонент не найден, возможно, его уже удалили",
    COMPONENT_IN_USE: "нельзя удалить: компонент есть в модификаторе или продукте, сначала уберите его оттуда",
  },
};

export type ComponentDictionary = typeof ru;

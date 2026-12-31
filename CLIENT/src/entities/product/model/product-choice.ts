import type { Composition, Modifier, Product } from "./product.schema";

// Что покупатель выбрал в составе: варианты модификаторов и компоненты, без которых попросил
export type CompositionChoice = { optionIds: string[]; removedIds: string[] };

export type BundleChoice = CompositionChoice & { groupId: string; productId: string };

// Весь выбор на странице продукта. Здесь только id: названия и цены всегда берутся у самого продукта
export type ProductChoice = CompositionChoice & { variantId: string | null; bundle: BundleChoice[] };

const sum = (numbers: number[]) => numbers.reduce((total, number) => total + number, 0);

export const findVariant = ({ variants }: Product, { variantId }: ProductChoice) =>
  variants.find(({ id }) => id === variantId);

// Места набора вместе с тем, что в них выбрано
export const toBundled = ({ bundleGroups }: Product, { bundle }: ProductChoice) =>
  bundleGroups.flatMap((group) => {
    const choice = bundle.find(({ groupId }) => groupId === group.id);
    const option = group.options.find(({ product }) => product.id === choice?.productId);
    return choice && option ? [{ group, option, choice }] : [];
  });

// Есть ли в модификаторе из чего выбрать, пустой не показываем
export const canSelect = ({ isActive, options }: Modifier) => isActive && options.some((option) => option.isActive);

export const toDefaultComposition = ({ modifiers }: Composition): CompositionChoice => ({
  optionIds: modifiers.filter(canSelect).flatMap(({ options, maxSelect }) =>
    options
      .filter(({ isActive, isDefault }) => isActive && isDefault)
      .slice(0, maxSelect ?? options.length)
      .map(({ id }) => id),
  ),
  removedIds: [],
});

// С чего открывается страница: первое, что есть в наличии
export const toDefaultChoice = (product: Product): ProductChoice => ({
  ...toDefaultComposition(product),
  variantId: (product.variants.find(({ isActive }) => isActive) ?? product.variants.at(0))?.id ?? null,
  bundle: product.bundleGroups.flatMap((group) => {
    const option = group.options.find(({ product: { isActive } }) => isActive) ?? group.options.at(0);
    return option
      ? [{ ...toDefaultComposition(option.product), groupId: group.id, productId: option.product.id }]
      : [];
  }),
});

// Нажали на вариант модификатора: один на выбор заменяется, из нескольких добавляется или убирается
export const toggleOption = ({ options, maxSelect, isRequired }: Modifier, optionId: string, optionIds: string[]) => {
  if (optionIds.includes(optionId)) {
    const isLast = options.filter(({ id }) => optionIds.includes(id)).length === 1;
    return isRequired && isLast ? optionIds : optionIds.filter((id) => id !== optionId);
  }
  const others = maxSelect === 1 ? optionIds.filter((id) => !options.some((option) => option.id === id)) : optionIds;
  return [...others, optionId];
};

const countSelected = ({ options }: Modifier, optionIds: string[]) =>
  options.filter(({ id }) => optionIds.includes(id)).length;

// Больше выбрать нельзя. Когда вариант один, предела нет: новый просто заменяет прежний
export const isFull = (modifier: Modifier, optionIds: string[]) =>
  modifier.maxSelect !== null && modifier.maxSelect > 1 && countSelected(modifier, optionIds) >= modifier.maxSelect;

// Обязательные модификаторы, в которых ещё ничего не выбрано
export const findMissing = ({ modifiers }: Composition, { optionIds }: CompositionChoice) =>
  modifiers.filter(
    (modifier) => modifier.isRequired && canSelect(modifier) && countSelected(modifier, optionIds) === 0,
  );

// Осталось ли обязательное без выбора: у самого продукта или у продуктов набора
export const hasMissing = (product: Product, choice: ProductChoice) =>
  findMissing(product, choice).length > 0 ||
  toBundled(product, choice).some((bundled) => findMissing(bundled.option.product, bundled.choice).length > 0);

const sumOptions = ({ modifiers }: Composition, { optionIds }: CompositionChoice) =>
  sum(modifiers.flatMap(({ options }) => options.filter(({ id }) => optionIds.includes(id)).map(({ price }) => price)));

// Доплаты в наборе: за сам продукт один раз, за его модификаторы на каждую штуку
const sumBundle = (product: Product, choice: ProductChoice) =>
  sum(
    toBundled(product, choice).map(
      (bundled) =>
        bundled.option.price + sumOptions(bundled.option.product, bundled.choice) * bundled.group.quantity,
    ),
  );

// Цена за одну единицу с выбранным. Скидка действует только на цену продукта, доплаты прибавляются целиком
export const toChoicePrice = (product: Product, choice: ProductChoice): Pick<Product, "price" | "sale"> => {
  const { price, sale } = findVariant(product, choice) ?? product;
  if (price === null) return { price, sale: null };

  const extra = sumOptions(product, choice) + sumBundle(product, choice);
  return { price: price + extra, sale: sale && { ...sale, price: sale.price + extra } };
};

// Выбор из корзины мог устареть: вариант закончился, модификатор убрали или сделали обязательным
const isCompositionFit = (composition: Composition, choice: CompositionChoice) => {
  const active = composition.modifiers.filter(canSelect);
  const activeIds = active.flatMap(({ options }) => options.filter(({ isActive }) => isActive).map(({ id }) => id));
  const removableIds = composition.components.filter(({ isRemovable }) => isRemovable).map(({ id }) => id);

  return (
    choice.optionIds.every((id) => activeIds.includes(id)) &&
    choice.removedIds.every((id) => removableIds.includes(id)) &&
    active.every((modifier) => countSelected(modifier, choice.optionIds) <= (modifier.maxSelect ?? Infinity)) &&
    findMissing(composition, choice).length === 0
  );
};

const isBundleFit = (product: Product, choice: ProductChoice) => {
  const bundled = toBundled(product, choice);
  return (
    bundled.length === product.bundleGroups.length &&
    bundled.length === choice.bundle.length &&
    bundled.every((item) => item.option.product.isActive && isCompositionFit(item.option.product, item.choice))
  );
};

// Есть ли в наличии сам продукт и выбранная разновидность
export const isInStock = (product: Product, choice: ProductChoice) =>
  product.isActive && (product.variants.length === 0 || (findVariant(product, choice)?.isActive ?? false));

// Можно ли заказать ровно то, что выбрано
export const isChoiceFit = (product: Product, choice: ProductChoice) =>
  isInStock(product, choice) &&
  (product.variants.length > 0 || choice.variantId === null) &&
  isCompositionFit(product, choice) &&
  isBundleFit(product, choice);

type Component = Omit<Composition["components"][number], "isRemovable">;

// Состав с учётом выбора: молоко заменили на овсяное, добавили сироп, лук убрали.
// Добавили то, что уже есть, например ещё моцареллы: в составе она один раз
export const toActualComponents = ({ components, modifiers }: Composition, choice: CompositionChoice): Component[] => {
  const selected = modifiers.flatMap(({ replacedComponentId, options }) =>
    options
      .filter(({ id }) => choice.optionIds.includes(id))
      .flatMap(({ component }) => (component ? [{ replacedComponentId, component }] : [])),
  );
  const replacedIds = selected.map(({ replacedComponentId }) => replacedComponentId);

  return [
    ...components.filter(({ id }) => !choice.removedIds.includes(id) && !replacedIds.includes(id)),
    ...selected.map(({ replacedComponentId, component }) => {
      const replaced = components.find(({ id }) => id === replacedComponentId);
      return { ...component, amount: replaced?.amount ?? null, unit: replaced?.unit ?? null };
    }),
  ].filter(({ id }, index, all) => all.findIndex((other) => other.id === id) === index);
};

// Аллергены во всём, что выбрано, у набора вместе. Каждый один раз
export const toAllergens = (product: Product, choice: ProductChoice) => [
  ...new Set(
    [
      ...toActualComponents(product, choice),
      ...toBundled(product, choice).flatMap((bundled) => toActualComponents(bundled.option.product, bundled.choice)),
    ]
      .filter(({ isAllergen }) => isAllergen)
      .map(({ name }) => name),
  ),
];

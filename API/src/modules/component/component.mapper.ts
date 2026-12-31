import type { PictureRef, ToPictureView } from "@/modules/picture";
import type { Component, Modifier } from "@/shared/database";

type ModifierRef = Pick<Modifier, "id" | "nameKk" | "nameRu" | "nameEn">;

export type ComponentRow = Component & {
  picture: PictureRef | null;
  modifierOptions: { modifier: ModifierRef }[];
};

// Вместо вариантов — их модификаторы, каждый один раз: два варианта могут быть из одного модификатора
export const toSecretComponent = ({ picture, modifierOptions, ...component }: ComponentRow, toPicture: ToPictureView) => ({
  ...component,
  picture: toPicture(picture),
  modifiers: [...new Map(modifierOptions.map(({ modifier }) => [modifier.id, modifier])).values()],
});

export const toComponentOption = <T extends { picture: PictureRef | null }>(
  { picture, ...component }: T,
  toPicture: ToPictureView,
) => ({ ...component, picture: toPicture(picture) });

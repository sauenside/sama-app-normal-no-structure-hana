import type { Component } from "@/entities/component";
import { pick } from "@/shared/lib/collections";
import { localizedKeys } from "@/shared/lib/localized";
import { createSelectionStore } from "@/shared/lib/stores";

const SELECTED_KEYS = ["id", ...localizedKeys("name"), "modifiers"] as const satisfies readonly (keyof Component)[];

export type SelectedComponent = Pick<Component, (typeof SELECTED_KEYS)[number]>;

export const useComponentSelection = createSelectionStore<SelectedComponent>();

export const toSelectedComponent = (component: SelectedComponent): SelectedComponent => pick(component, SELECTED_KEYS);

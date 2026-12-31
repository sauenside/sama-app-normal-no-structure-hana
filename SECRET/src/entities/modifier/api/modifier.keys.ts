import { createQueryKeys } from "@/shared/api/factories";
import type { ModifierListQuery } from "./modifier.api";

export const modifierKeys = createQueryKeys<ModifierListQuery>("modifiers");

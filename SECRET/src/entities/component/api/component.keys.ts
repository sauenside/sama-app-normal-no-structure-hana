import { createQueryKeys } from "@/shared/api/factories";
import type { ComponentListQuery } from "./component.api";

export const componentKeys = createQueryKeys<ComponentListQuery>("components");

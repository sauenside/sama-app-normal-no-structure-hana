import { useRef } from "react";
import type { ProductType } from "@/entities/product";
import { pick } from "@/shared/lib/collections";
import type { AnyForm } from "@/shared/lib/form";
import type { ProductFormValues } from "./product-form.schema";

// Поля, которые есть только у продукта этого вида
const OWN_FIELDS: Record<ProductType, (keyof ProductFormValues)[]> = {
  SIMPLE: ["unit", "attributes", "variants", "components", "modifiers"],
  BUNDLE: ["bundleGroups"],
};

// Смена вида нового продукта: чужие поля пустеют, а если вернуть прежний вид, вернётся и заполненное
export const useProductType = (form: AnyForm, initialValues: ProductFormValues) => {
  const filled = useRef<Partial<ProductFormValues>>({});

  return (type: ProductType) => {
    const values = form.state.values as ProductFormValues;
    if (type === values.type) return;

    filled.current = { ...filled.current, ...pick(values, OWN_FIELDS[values.type]) };
    for (const field of OWN_FIELDS[values.type]) form.setFieldValue(field, initialValues[field]);
    for (const field of OWN_FIELDS[type]) form.setFieldValue(field, filled.current[field] ?? initialValues[field]);
    form.setFieldValue("type", type);
  };
};

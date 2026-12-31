import type { AnyForm } from "./form.types";

// Снимает показанные ошибки у всех полей или только у тех, чьё имя начинается с prefix
export const clearFieldErrors = (form: AnyForm, prefix = "") => {
  for (const field of Object.keys(form.state.fieldMeta)) {
    if (field.startsWith(prefix)) form.setFieldMeta(field, (meta) => ({ ...meta, errorMap: {}, errorSourceMap: {} }));
  }
};

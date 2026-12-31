// Старый способ: выделить текст в невидимом поле и скопировать выделенное
const copySelected = (text: string) => {
  const field = document.createElement("textarea");
  field.value = text;
  // readOnly: иначе на телефоне выскочит клавиатура
  field.readOnly = true;
  // fixed: поле встаёт в пределах экрана, и страница к нему не прокручивается
  field.style.position = "fixed";
  field.style.top = "0px";
  field.style.opacity = "0";
  document.body.append(field);
  field.select();
  // На iPhone одного select мало
  field.setSelectionRange(0, text.length);
  const isCopied = document.execCommand("copy");
  field.remove();
  return isCopied;
};

// Копирует текст и отвечает, получилось ли. По адресу без https у браузера нет navigator.clipboard
export const copyText = async (text: string) => {
  if (!window.isSecureContext) return copySelected(text);
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return copySelected(text);
  }
};

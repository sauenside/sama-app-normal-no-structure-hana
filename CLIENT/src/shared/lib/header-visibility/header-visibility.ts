// Спрятана ли шапка, знает только CSS: от класса зависит --header-top, а от неё всё, что прилипает под шапкой.
// Поэтому прокрутка ничего не перерисовывает, а новое место известно сразу
export const setHeaderHidden = (isHidden: boolean) => {
  document.documentElement.classList.toggle("is-header-hidden", isHidden);
};

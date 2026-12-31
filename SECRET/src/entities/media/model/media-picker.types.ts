import type { ReactNode } from "react";
import type { Media } from "./schemas";

export type MediaPickerProps = {
  id: string;
  value: Media | null;
  onChange: (media: Media) => void;
  invalid: boolean;
};

// Загрузка картинки — отдельная фича; в форму записи её подставляет страница
export type MediaPickerRender = (props: MediaPickerProps) => ReactNode;

export type MediaGalleryProps = {
  id: string;
  value: Media[];
  // Функция от текущего списка, а не готовый список: пока файлы загружаются, его могли изменить
  onChange: (update: (gallery: Media[]) => Media[]) => void;
  invalid: boolean;
};

// То же для нескольких картинок
export type MediaGalleryRender = (props: MediaGalleryProps) => ReactNode;

export const ru = {
  types: {
    NONE: "нет",
    EMOJI: "эмодзи",
  },
  noneHint: "покупатели увидят только название, без значка",

  // Форматы те же, что в MEDIA_ACCEPT
  requirements: "PNG, JPG или WebP до {count} МБ",
  pictureRequirements: "{requirements}, {sizeHint}",
  galleryRequirements: "{requirements}, {sizeHint}, можно несколько сразу",
  dropPicture: "выберите или перетащите картинку",
  dropPictures: "выберите или перетащите фото",
  replaceHint: "нажмите или перетащите файл, чтобы заменить",
  uploading: "загружаем…",
  uploadingCount: "загружаем: {count}",
  mainPicture: "главное",
  notUploaded: "картинка не загружена",
  notUploadedCount: "не загружено: {count} из {total}",

  rules: {
    emoji: "выберите эмодзи",
    picture: "загрузите картинку",
  },
  // Коды ошибок из ответа API и свои: файл проверяется ещё до отправки
  errors: {
    VALIDATION_ERROR: "файл не подходит: проверьте формат и размер",
    PICTURE_NOT_UPLOADED: "файл не дошёл до хранилища, попробуйте ещё раз",
    PICTURE_INVALID_UPLOAD: "загруженный файл не совпал с выбранным: проверьте формат и размер",
    PICTURE_UNREADABLE: "не удалось прочитать картинку, попробуйте другой файл",
    STORAGE_UNAVAILABLE: "не удалось загрузить файл в хранилище, попробуйте ещё раз",
  },
};

export type MediaDictionary = typeof ru;

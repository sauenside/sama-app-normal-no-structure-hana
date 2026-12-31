import type { MediaDictionary } from "./ru.dictionary";

export const kk: MediaDictionary = {
  types: {
    NONE: "жоқ",
    EMOJI: "эмодзи",
  },
  noneHint: "сатып алушылар тек атауын көреді, белгішесіз",

  requirements: "PNG, JPG немесе WebP, ең көбі {count} МБ",
  pictureRequirements: "{requirements}, {sizeHint}",
  galleryRequirements: "{requirements}, {sizeHint}, бірден бірнешеуін қосуға болады",
  dropPicture: "суретті таңдаңыз немесе сүйреп әкеліңіз",
  dropPictures: "фотоны таңдаңыз немесе сүйреп әкеліңіз",
  replaceHint: "ауыстыру үшін басыңыз немесе файлды сүйреп әкеліңіз",
  uploading: "жүктеліп жатыр…",
  uploadingCount: "жүктеліп жатыр: {count}",
  mainPicture: "негізгі",
  notUploaded: "сурет жүктелмеді",
  notUploadedCount: "жүктелмеді: {total} ішінен {count}",

  rules: {
    emoji: "эмодзиді таңдаңыз",
    picture: "суретті жүктеңіз",
  },
  errors: {
    VALIDATION_ERROR: "файл жарамайды: пішімі мен көлемін тексеріңіз",
    PICTURE_NOT_UPLOADED: "файл қоймаға жетпеді, қайталап көріңіз",
    PICTURE_INVALID_UPLOAD: "жүктелген файл таңдалғанымен сәйкес келмеді: пішімі мен көлемін тексеріңіз",
    PICTURE_UNREADABLE: "суретті оқу мүмкін болмады, басқа файлды қолданып көріңіз",
    STORAGE_UNAVAILABLE: "файлды қоймаға жүктеу мүмкін болмады, қайталап көріңіз",
  },
};

import type { MediaDictionary } from "./ru.dictionary";

export const en: MediaDictionary = {
  types: {
    NONE: "none",
    EMOJI: "emoji",
  },
  noneHint: "customers will see only the name, without an icon",

  requirements: "PNG, JPG or WebP up to {count} MB",
  pictureRequirements: "{requirements}, {sizeHint}",
  galleryRequirements: "{requirements}, {sizeHint}, you can add several at once",
  dropPicture: "choose or drag a picture here",
  dropPictures: "choose or drag photos here",
  replaceHint: "press or drag a file here to replace it",
  uploading: "uploading…",
  uploadingCount: "uploading: {count}",
  mainPicture: "main",
  notUploaded: "picture not uploaded",
  notUploadedCount: "not uploaded: {count} of {total}",

  rules: {
    emoji: "choose an emoji",
    picture: "upload a picture",
  },
  errors: {
    VALIDATION_ERROR: "the file does not fit: check its format and size",
    PICTURE_NOT_UPLOADED: "the file did not reach the storage, try again",
    PICTURE_INVALID_UPLOAD: "the uploaded file does not match the selected one: check its format and size",
    PICTURE_UNREADABLE: "could not read the picture, try another file",
    STORAGE_UNAVAILABLE: "could not upload the file to the storage, try again",
  },
};

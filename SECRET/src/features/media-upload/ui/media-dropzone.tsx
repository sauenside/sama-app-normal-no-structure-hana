"use client";

import { MEDIA_MAX_SIZE_MB, mediaDictionary, type MediaPickerProps } from "@/entities/media";
import { useDictionary } from "@/shared/i18n";
import { fillText } from "@/shared/lib/formatters";
import { useMediaUpload } from "../model/use-media-upload";
import { FileDropzone } from "./file-dropzone";

type MediaDropzoneProps = MediaPickerProps & {
  // Какая картинка подойдёт лучше: «квадрат от 512 px»
  sizeHint: string;
};

// Одна картинка: новая заменяет прежнюю
export const MediaDropzone = ({ id, value, onChange, invalid, sizeHint }: MediaDropzoneProps) => {
  const dictionary = useDictionary(mediaDictionary);
  const { upload, uploadingCount } = useMediaUpload();
  const requirements = fillText(dictionary.requirements, { count: MEDIA_MAX_SIZE_MB });
  const uploading = uploadingCount > 0;

  return (
    <FileDropzone
      id={id}
      invalid={invalid}
      uploading={uploading}
      previewUrl={value?.urls.card}
      title={
        uploading
          ? dictionary.uploading
          : value
            ? `${value.width} × ${value.height} px`
            : dictionary.dropPicture
      }
      hint={value ? dictionary.replaceHint : fillText(dictionary.pictureRequirements, { requirements, sizeHint })}
      onFiles={async (files) => {
        const [media] = await upload(files);
        if (media) onChange(media);
      }}
    />
  );
};

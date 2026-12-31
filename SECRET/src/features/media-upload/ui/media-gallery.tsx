"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Trash } from "lucide-react";
import { MEDIA_MAX_SIZE_MB, mediaDictionary, type MediaGalleryProps as GalleryProps } from "@/entities/media";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import clsx from "clsx";
import { useDictionary } from "@/shared/i18n";
import { moveItem } from "@/shared/lib/collections";
import { fillText, formatText } from "@/shared/lib/formatters";
import { IconButton } from "@/shared/ui/controls/icon-button";
import { useMediaUpload } from "../model/use-media-upload";
import { FileDropzone } from "./file-dropzone";
import "./media-gallery.css";

type MediaGalleryProps = GalleryProps & {
  // Какая картинка подойдёт лучше: «квадрат от 1024 px»
  sizeHint: string;
};

// Несколько картинок по порядку, первая главная. Порядок меняют перетаскиванием,
// а на телефоне, где его нет, стрелками
export const MediaGallery = ({ id, value, onChange, invalid, sizeHint }: MediaGalleryProps) => {
  const dictionary = useDictionary(mediaDictionary);
  const { upload, uploadingCount } = useMediaUpload();
  const requirements = fillText(dictionary.requirements, { count: MEDIA_MAX_SIZE_MB });
  const [draggedId, setDraggedId] = useState<string | null>(null);

  const move = (mediaId: string, toIndex: number) =>
    onChange((gallery) => {
      const fromIndex = gallery.findIndex((media) => media.id === mediaId);
      return fromIndex === -1 ? gallery : moveItem(gallery, fromIndex, toIndex);
    });

  return (
    <div className="media-gallery">
      {value.length > 0 && (
        <div className="media-gallery-tiles">
          {value.map((media, index) => (
            <div
              key={media.id}
              className={clsx("media-gallery-tile", media.id === draggedId && "is-dragged")}
              draggable
              onDragStart={() => setDraggedId(media.id)}
              onDragEnter={() => {
                if (draggedId && draggedId !== media.id) move(draggedId, index);
              }}
              onDragOver={(event) => {
                // Без этого браузер считает, что сюда бросить нельзя
                if (draggedId) event.preventDefault();
              }}
              onDragEnd={() => setDraggedId(null)}
            >
              <div className="media-gallery-picture" style={{ backgroundImage: `url("${media.urls.card}")` }}>
                {index === 0 && (
                  <div className="media-gallery-badge">{formatText(dictionary.mainPicture, TEXT_CASE.label)}</div>
                )}
              </div>
              <div className="media-gallery-buttons">
                <IconButton size="sm" disabled={index === 0} onClick={() => move(media.id, index - 1)}>
                  <ArrowLeft size={ICON_SIZE.medium} />
                </IconButton>
                <IconButton size="sm" disabled={index === value.length - 1} onClick={() => move(media.id, index + 1)}>
                  <ArrowRight size={ICON_SIZE.medium} />
                </IconButton>
                <IconButton
                  size="sm"
                  onClick={() => onChange((gallery) => gallery.filter((item) => item.id !== media.id))}
                >
                  <Trash size={ICON_SIZE.medium} />
                </IconButton>
              </div>
            </div>
          ))}
        </div>
      )}
      <FileDropzone
        id={id}
        multiple
        invalid={invalid}
        uploading={uploadingCount > 0}
        title={uploadingCount > 0 ? fillText(dictionary.uploadingCount, { count: uploadingCount }) : dictionary.dropPictures}
        hint={fillText(dictionary.galleryRequirements, { requirements, sizeHint })}
        onFiles={async (files) => {
          const uploaded = await upload(files);
          if (uploaded.length > 0) onChange((gallery) => [...gallery, ...uploaded]);
        }}
      />
    </div>
  );
};

"use client";

import { useState } from "react";
import { Upload } from "lucide-react";
import { MEDIA_ACCEPT } from "@/entities/media";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import clsx from "clsx";
import { formatText } from "@/shared/lib/formatters";
import { Spinner } from "@/shared/ui/primitives/spinner";
import "./file-dropzone.css";

type FileDropzoneProps = {
  id: string;
  multiple?: boolean;
  invalid: boolean;
  uploading: boolean;
  // Уже загруженная картинка вместо значка
  previewUrl?: string;
  title: string;
  hint: string;
  onFiles: (files: File[]) => void;
};

// Поле, в которое картинки перетаскивают или выбирают кликом
export const FileDropzone = ({
  id,
  multiple,
  invalid,
  uploading,
  previewUrl,
  title,
  hint,
  onFiles,
}: FileDropzoneProps) => {
  const [dragging, setDragging] = useState(false);

  const send = (list: FileList | null) => {
    const files = [...(list ?? [])];
    if (files.length > 0) onFiles(multiple ? files : files.slice(0, 1));
  };

  return (
    <label
      className={clsx("file-dropzone", dragging && "is-dragging", invalid && "is-invalid")}
      htmlFor={id}
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        send(event.dataTransfer.files);
      }}
    >
      <input
        id={id}
        className="file-dropzone-input"
        type="file"
        accept={MEDIA_ACCEPT.join(",")}
        multiple={multiple}
        onChange={(event) => {
          send(event.target.files);
          // Сбрасываем, чтобы повторный выбор того же файла снова сработал
          event.target.value = "";
        }}
      />
      <div
        className="file-dropzone-preview"
        style={previewUrl && !uploading ? { backgroundImage: `url("${previewUrl}")` } : undefined}
      >
        {uploading ? <Spinner size={ICON_SIZE.large} /> : !previewUrl && <Upload size={ICON_SIZE.large} />}
      </div>
      <div className="file-dropzone-text">
        <div className="file-dropzone-title">{formatText(title, TEXT_CASE.label)}</div>
        <div className="file-dropzone-hint">{formatText(hint, TEXT_CASE.hint)}</div>
      </div>
    </label>
  );
};

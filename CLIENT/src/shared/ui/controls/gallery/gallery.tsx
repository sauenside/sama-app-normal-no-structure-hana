"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import type { Picture } from "@/shared/api/schemas";
import { Thumb } from "@/shared/ui/primitives/thumb";
import "./gallery.css";

type GalleryProps = {
  pictures: Picture[];
  // Для поиска по картинкам
  alt: string;
  // Какое показать, например фото выбранного цвета
  pictureId?: string | null;
};

const toMedia = (picture: Picture) => ({ mediaType: "PICTURE", emoji: null, picture }) as const;

export const Gallery = ({ pictures, alt, pictureId }: GalleryProps) => {
  const slidesRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const pictureIndex = pictures.findIndex(({ id }) => id === pictureId);

  const scrollToSlide = (index: number, behavior: ScrollBehavior) => {
    const slides = slidesRef.current;
    slides?.scrollTo({ left: slides.clientWidth * index, behavior });
  };

  // Сменили цвет — показываем его фото. Без плавности: через десяток чужих фото листать незачем
  useEffect(() => {
    if (pictureIndex >= 0) scrollToSlide(pictureIndex, "instant");
  }, [pictureIndex]);

  return (
    <div className="gallery">
      <div
        ref={slidesRef}
        className="gallery-slides"
        onScroll={({ currentTarget: { scrollLeft, clientWidth } }) =>
          setActiveIndex(Math.round(scrollLeft / clientWidth))
        }
      >
        {pictures.map((picture, index) => (
          <Thumb
            key={picture.id}
            media={toMedia(picture)}
            size="hero"
            alt={alt}
            isMain={index === Math.max(pictureIndex, 0)}
          />
        ))}
      </div>
      {pictures.length > 1 && (
        <div className="gallery-previews">
          {pictures.map((picture, index) => (
            <button
              key={picture.id}
              type="button"
              className={clsx("gallery-preview", index === activeIndex && "is-active")}
              onClick={() => scrollToSlide(index, "smooth")}
            >
              <Thumb media={toMedia(picture)} size="md" alt={alt} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

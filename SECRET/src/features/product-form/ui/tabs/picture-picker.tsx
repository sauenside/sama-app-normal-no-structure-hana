import { MediaThumb, type Media } from "@/entities/media";
import { productDictionary } from "@/entities/product";
import { useDictionary } from "@/shared/i18n";
import { fillText } from "@/shared/lib/formatters";
import { Dropdown, MenuItem, MenuScroll, MenuSeparator } from "@/shared/ui/overlays/dropdown";

type PicturePickerProps = {
  // Галерея продукта
  pictures: Media[];
  value: string | null;
  onChange: (pictureId: string | null) => void;
};

// Выбор одного фото из галереи продукта, необязательный
export const PicturePicker = ({ pictures, value, onChange }: PicturePickerProps) => {
  const dictionary = useDictionary(productDictionary);

  return (
    <Dropdown
      label={<MediaThumb media={pictures.find((picture) => picture.id === value) ?? null} />}
      variant="compact"
    >
      {(close) => {
        const select = (pictureId: string | null) => {
          onChange(pictureId);
          close();
        };

        return (
          <>
            <MenuItem checked={value === null} onClick={() => select(null)}>
              {dictionary.noOwnPicture}
            </MenuItem>
            <MenuSeparator />
            <MenuScroll>
              {pictures.map((picture, index) => (
                <MenuItem key={picture.id} checked={picture.id === value} onClick={() => select(picture.id)}>
                  <MediaThumb media={picture} />
                  {fillText(dictionary.pictureNumber, { number: index + 1 })}
                </MenuItem>
              ))}
            </MenuScroll>
          </>
        );
      }}
    </Dropdown>
  );
};

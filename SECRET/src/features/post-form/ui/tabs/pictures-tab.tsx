import type { MediaGalleryRender } from "@/entities/media";
import type { PostForm } from "../../model/use-post-form";

type PicturesTabProps = {
  form: PostForm;
  renderMediaGallery: MediaGalleryRender;
};

// Фото публикации, необязательные; первое — обложка
export const PicturesTab = ({ form, renderMediaGallery }: PicturesTabProps) => (
  <form.Field name="pictures">
    {(field) =>
      renderMediaGallery({
        id: "post-pictures",
        value: field.state.value,
        onChange: (update) => field.handleChange(update),
        invalid: field.state.meta.errors.length > 0,
      })
    }
  </form.Field>
);

"use client";

import { useRouter } from "next/navigation";
import { postDictionary } from "@/entities/post";
import { MediaGallery } from "@/features/media-upload";
import { PostEditor } from "@/features/post-form";
import { commonDictionary } from "@/shared/config/dictionary";
import { ROUTES } from "@/shared/config/routes";
import { useDictionary } from "@/shared/i18n";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

type PostEditorRouteProps = {
  // Есть — изменение, нет — создание
  postId?: string;
};

// Страница формы публикации. В шапке — стрелка назад к списку и название формы
export const PostEditorRoute = ({ postId }: PostEditorRouteProps) => {
  const dictionary = useDictionary(postDictionary);
  const common = useDictionary(commonDictionary);
  const router = useRouter();
  useHeaderTitle(postId ? common.pages.post : common.pages.postNew, ROUTES.posts);

  return (
    <FormPage>
      <PostEditor
        postId={postId}
        renderMediaGallery={(galleryProps) => <MediaGallery {...galleryProps} sizeHint={dictionary.pictureHint} />}
        // Создали — открываем страницу новой публикации, изменили — остаёмся
        onSaved={(saved) => {
          if (!postId) router.push(ROUTES.post(saved.id));
        }}
        onCancel={() => router.push(ROUTES.posts)}
      />
    </FormPage>
  );
};

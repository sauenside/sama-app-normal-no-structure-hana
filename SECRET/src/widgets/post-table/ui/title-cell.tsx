import { MediaThumb } from "@/entities/media";
import { displayTitle, type PostListItem } from "@/entities/post";
import { useLocale } from "@/shared/i18n";
import { TextCell } from "@/shared/ui/primitives/text-cell";

export const TitleCell = ({ post }: { post: PostListItem }) => {
  const locale = useLocale();

  return (
    <TextCell strong media={<MediaThumb media={post.cover} />}>
      {displayTitle(post, locale)}
    </TextCell>
  );
};

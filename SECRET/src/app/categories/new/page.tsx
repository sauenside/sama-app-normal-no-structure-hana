import { CategoryEditorRoute } from "@/routes/category-editor";
import type { RouteOrigin } from "@/shared/config/routes";
import { createPageMetadata } from "@/shared/lib/metadata";

type NewCategoryPageProps = {
  searchParams: Promise<{ parentId?: string; from?: RouteOrigin }>;
};

export const generateMetadata = createPageMetadata("categoryNew");

const NewCategoryPage = async ({
  searchParams,
}: NewCategoryPageProps) => {
  const { parentId, from } = await searchParams;

  return <CategoryEditorRoute mode="create" parentId={parentId ?? null} from={from} />;
};

export default NewCategoryPage;

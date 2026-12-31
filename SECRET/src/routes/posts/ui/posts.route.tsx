"use client";

import { useRouter } from "next/navigation";
import { PostActionsMenu } from "@/features/post-bulk-actions";
import { CreatePostButton } from "@/features/post-form";
import { ROUTES } from "@/shared/config/routes";
import { ResourcePage, ResourcePageActions } from "@/shared/ui/templates/resource-page";
import { PostMetrics } from "@/widgets/post-metrics";
import { PostTable } from "@/widgets/post-table";
import { PostToolbar } from "@/widgets/post-toolbar";

export const PostsRoute = () => {
  const router = useRouter();

  return (
    <ResourcePage
      actions={
        <ResourcePageActions>
          <CreatePostButton />
          <PostActionsMenu onEdit={(id) => router.push(ROUTES.post(id))} />
        </ResourcePageActions>
      }
      metrics={<PostMetrics />}
      toolbar={<PostToolbar />}
      table={<PostTable />}
    />
  );
};

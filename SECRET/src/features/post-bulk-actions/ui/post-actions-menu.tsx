import { displayTitle, postDictionary, useBulkDeletePosts, useBulkUpdatePosts } from "@/entities/post";
import { useDisplayActions, createResourceActionsMenu } from "@/shared/ui/resource-kit";
import { usePostSelection, type SelectedPost } from "../model/selection.store";

export const PostActionsMenu = createResourceActionsMenu<SelectedPost>({
  useSelection: usePostSelection,
  useBulkUpdate: useBulkUpdatePosts,
  useBulkDelete: useBulkDeletePosts,
  useBulkActions: useDisplayActions,
  getLabel: displayTitle,
  dictionary: postDictionary,
});

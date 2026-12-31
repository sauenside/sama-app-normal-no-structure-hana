import type { PostListItem } from "@/entities/post";
import { pick } from "@/shared/lib/collections";
import { localizedKeys } from "@/shared/lib/localized";
import { createSelectionStore } from "@/shared/lib/stores";

const SELECTED_KEYS = ["id", ...localizedKeys("title")] as const satisfies readonly (keyof PostListItem)[];

export type SelectedPost = Pick<PostListItem, (typeof SELECTED_KEYS)[number]>;

export const usePostSelection = createSelectionStore<SelectedPost>();

export const toSelectedPost = (post: SelectedPost): SelectedPost => pick(post, SELECTED_KEYS);

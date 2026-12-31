// Где покупатель находит публикацию
export const POST_PLACES = ["listed", "unlisted"] as const;

export type PostPlace = (typeof POST_PLACES)[number];

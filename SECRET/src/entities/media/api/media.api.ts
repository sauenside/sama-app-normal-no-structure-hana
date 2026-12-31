import { z } from "zod";
import { http } from "@/shared/api/client";
import { mediaSchema, type Media } from "../model/schemas";

export type MediaApi = {
  upload: (file: File) => Promise<Media>;
};

const uploadTicketSchema = z.object({
  picture: z.object({ id: z.string() }),
  upload: z.object({
    url: z.string(),
    method: z.literal("PUT"),
    headers: z.record(z.string(), z.string()),
  }),
});

const PATH = "/pictures";

const readDimensions = async (file: File) => {
  try {
    const bitmap = await createImageBitmap(file);
    const size = { width: bitmap.width, height: bitmap.height };
    bitmap.close();
    return size;
  } catch {
    throw new Error("PICTURE_UNREADABLE");
  }
};

// Сообщение ошибки — код из словаря media, как и у ошибок API.
// Файл идёт в хранилище напрямую по подписанной ссылке, сервер только выдаёт ссылку и проверяет результат
export const mediaApi: MediaApi = {
  upload: async (file) => {
    const { width, height } = await readDimensions(file);

    const ticket = uploadTicketSchema.parse(
      (await http.post(PATH, { contentType: file.type, size: file.size, width, height })).data,
    );

    const response = await fetch(ticket.upload.url, {
      method: ticket.upload.method,
      headers: ticket.upload.headers,
      body: file,
    }).catch(() => null);
    if (!response?.ok) throw new Error("STORAGE_UNAVAILABLE");

    return mediaSchema.parse((await http.post(`${PATH}/${ticket.picture.id}/confirm`)).data);
  },
};

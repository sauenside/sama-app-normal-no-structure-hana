import type { NextRequest } from "next/server";
import { env } from "@/shared/config/env";
import { forgetAll } from "@/shared/lib/remember";

// API зовёт этот адрес после каждой правки в панели. Чужим сбрасывать память нельзя: она защищает API от нагрузки
export const POST = (request: NextRequest) => {
  if (!env.refreshKey || request.headers.get("authorization") !== `Bearer ${env.refreshKey}`) {
    return new Response(null, { status: 403 });
  }

  forgetAll();
  return new Response(null, { status: 204 });
};

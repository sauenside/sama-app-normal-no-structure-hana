import type { NextRequest } from "next/server";
import { forward } from "@/shared/api/client";

// Отзыв, предложение или жалоба из формы. Проверяет их сам API
export const POST = (request: NextRequest) => forward("/reviews", request);

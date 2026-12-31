import type { ReactNode } from "react";
import { formatText } from "@/shared/lib/formatters";
import "./message-page.css";

type MessagePageProps = {
  title: string;
  text?: string;
  // Ссылка или кнопка, что делать дальше
  action?: ReactNode;
};

// Страница из одного сообщения: не найдено, ошибка
export const MessagePage = ({ title, text, action }: MessagePageProps) => (
  <div className="message-page">
    <div className="message-page-title">{formatText(title)}</div>
    {text && <div className="message-page-text">{formatText(text)}</div>}
    {action}
  </div>
);

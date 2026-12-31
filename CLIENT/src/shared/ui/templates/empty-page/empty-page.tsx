"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/shared/config/routes";
import { useLocale } from "@/shared/providers";
import { PrimaryButton } from "@/shared/ui/controls/primary-button";
import { MessagePage } from "@/shared/ui/templates/message-page";
import "./empty-page.css";

const SECONDS = 10;

// Смотреть здесь нечего: через 10 секунд откроется меню, ждать не обязательно.
// Меню встаёт в истории на место этой страницы, иначе кнопка «назад» возвращала бы к таймеру
export const EmptyPage = ({ title, text }: { title: string; text?: string }) => {
  const router = useRouter();
  const { dictionary, toPath } = useLocale();
  const [seconds, setSeconds] = useState(SECONDS);
  const menuPath = toPath(ROUTES.menu);

  useEffect(() => {
    if (seconds === 0) {
      router.replace(menuPath);
      return;
    }
    const timeout = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(timeout);
  }, [seconds, menuPath, router]);

  return (
    <MessagePage
      title={title}
      text={text}
      action={
        <div className="empty-page-action">
          <div className="timer" style={{ animationDuration: `${SECONDS}s` }}>
            <div className="timer-value">{seconds}</div>
          </div>
          <PrimaryButton href={menuPath} isReplace>
            {dictionary.toMenu}
          </PrimaryButton>
        </div>
      }
    />
  );
};

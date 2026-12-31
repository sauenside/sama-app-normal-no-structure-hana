"use client";

import { useState, type ReactNode } from "react";
import { PageLink } from "@/shared/ui/primitives/page-link";

type HoverLinkProps = {
  href: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
};

// Страница готовится заранее, только когда к ссылке подвели мышь или палец. Обычная ссылка готовит её,
// едва появившись на экране: меню из сотни продуктов разом отправляло бы в API сотню запросов
export const HoverLink = ({ href, className, onClick, children }: HoverLinkProps) => {
  const [isNear, setIsNear] = useState(false);

  return (
    <PageLink
      href={href}
      className={className}
      prefetch={isNear ? null : false}
      onPointerEnter={() => setIsNear(true)}
      onClick={onClick}
    >
      {children}
    </PageLink>
  );
};

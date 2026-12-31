"use client";

import type { ComponentProps } from "react";
import Link, { useLinkStatus } from "next/link";
import "./page-link.css";

const PendingMark = () => useLinkStatus().pending && <div className="pending-mark" />;

// Ссылка внутри сайта: пока следующая страница загружается, нажатая ссылка бледнеет
export const PageLink = ({ children, ...props }: ComponentProps<typeof Link>) => (
  <Link {...props}>
    {children}
    <PendingMark />
  </Link>
);

import { Search } from "lucide-react";
import { ICON_SIZE } from "@/shared/config/icon";
import { formatText } from "@/shared/lib/formatters";
import { PageLink } from "@/shared/ui/primitives/page-link";
import "./search-field.css";

// Выглядит как поле поиска, но открывает страницу, где это поле настоящее
export const SearchLink = ({ href, children }: { href: string; children: string }) => (
  <PageLink href={href} className="search-field">
    <Search size={ICON_SIZE.medium} className="search-field-icon" />
    <div className="search-field-text">{formatText(children)}</div>
  </PageLink>
);

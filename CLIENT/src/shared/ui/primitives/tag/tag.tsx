import { formatText } from "@/shared/lib/formatters";
import "./tag.css";

// Серая капсула с коротким словом
export const Tag = ({ children }: { children: string }) => <div className="tag">{formatText(children)}</div>;

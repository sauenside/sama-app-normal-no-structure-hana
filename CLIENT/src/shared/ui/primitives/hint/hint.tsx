import { formatText } from "@/shared/lib/formatters";
import "./hint.css";

// Мелкое серое пояснение
export const Hint = ({ children }: { children: string }) => <div className="hint">{formatText(children)}</div>;

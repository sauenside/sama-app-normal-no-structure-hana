import { formatText } from "@/shared/lib/formatters";
import "./prose.css";

// Длинный текст с абзацами
export const Prose = ({ children }: { children: string }) => <div className="prose">{formatText(children)}</div>;

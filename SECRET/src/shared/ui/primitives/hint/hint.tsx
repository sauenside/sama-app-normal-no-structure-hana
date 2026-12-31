import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import "./hint.css";

// Мелкое серое пояснение: под полем, под названием, над списком
export const Hint = ({ children }: { children: string }) => (
  <div className="hint">{formatText(children, TEXT_CASE.hint)}</div>
);

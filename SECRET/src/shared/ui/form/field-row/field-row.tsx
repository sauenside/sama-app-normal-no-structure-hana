import type { ReactNode } from "react";
import "./field-row.css";

// Два поля рядом, на телефоне друг под другом
export const FieldRow = ({ children }: { children: ReactNode }) => <div className="field-row">{children}</div>;

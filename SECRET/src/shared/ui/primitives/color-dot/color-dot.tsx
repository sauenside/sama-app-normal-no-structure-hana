import type { ReactNode } from "react";
import "./color-dot.css";

// Кружок с самим цветом, например #d70015
export const ColorDot = ({ color }: { color: string }) => <div className="color-dot" style={{ background: color }} />;

// Несколько кружков в одну строку
export const ColorDots = ({ children }: { children: ReactNode }) => <div className="color-dots">{children}</div>;

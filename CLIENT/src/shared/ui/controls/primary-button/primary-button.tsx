import type { ReactNode } from "react";
import { formatText } from "@/shared/lib/formatters";
import { PageLink } from "@/shared/ui/primitives/page-link";
import "./primary-button.css";

type PrimaryButtonProps = {
  icon?: ReactNode;
  children: string;
} & (
  | {
      href: string;
      target?: "_blank";
      // Новая страница встаёт в истории на место этой
      isReplace?: boolean;
    }
  | { onClick?: () => void; isSubmit?: boolean; isDisabled?: boolean }
);

// Главное действие страницы: кнопка или ссылка, если ведёт на другой адрес
export const PrimaryButton = ({ icon, children, ...props }: PrimaryButtonProps) => {
  if ("href" in props) {
    return (
      <PageLink href={props.href} target={props.target} replace={props.isReplace} className="primary-button">
        {icon}
        {formatText(children)}
      </PageLink>
    );
  }

  return (
    <button
      type={props.isSubmit ? "submit" : "button"}
      className="primary-button"
      disabled={props.isDisabled}
      onClick={props.onClick}
    >
      {icon}
      {formatText(children)}
    </button>
  );
};

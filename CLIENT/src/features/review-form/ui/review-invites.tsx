import { ArrowRight, Heart, Lightbulb, MessageSquareWarning } from "lucide-react";
import { REVIEW_TYPES } from "@/entities/review";
import type { Dictionary } from "@/shared/config/dictionary";
import { ICON_SIZE } from "@/shared/config/icon";
import { ROUTES } from "@/shared/config/routes";
import { formatText } from "@/shared/lib/formatters";
import { HoverLink } from "@/shared/ui/primitives/hover-link";
import { IconBadge } from "@/shared/ui/primitives/icon-badge";
import "./review-invites.css";

const INVITE_ICON = { REVIEW: Heart, SUGGESTION: Lightbulb, COMPLAINT: MessageSquareWarning };

type ReviewInvitesProps = {
  dictionary: Dictionary;
  toPath: (path: string) => string;
};

// Приглашения написать: каждая плитка открывает форму, где тип уже выбран
export const ReviewInvites = ({ dictionary, toPath }: ReviewInvitesProps) => (
  <div className="review-invites">
    {REVIEW_TYPES.map((type) => {
      const { title, text, action } = dictionary.reviewInvites[type];
      return (
        <HoverLink key={type} href={toPath(ROUTES.reviewNew(type))} className="review-invite">
          <IconBadge icon={INVITE_ICON[type]} />
          <div className="review-invite-title">{formatText(title)}</div>
          <div>{formatText(text)}</div>
          <div className="review-invite-action">
            {formatText(action)}
            <ArrowRight size={ICON_SIZE.medium} />
          </div>
        </HoverLink>
      );
    })}
  </div>
);

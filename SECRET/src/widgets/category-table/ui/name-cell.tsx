"use client";

import { ChevronRight } from "lucide-react";
import { CategoryMedia, categoryDictionary } from "@/entities/category";
import { ICON_SIZE, ICON_STROKE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import clsx from "clsx";
import { useDictionary, useLocale } from "@/shared/i18n";
import { countLabel, formatText } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { useCategoryExpanded } from "../model/expanded.store";
import type { CategoryRow } from "../model/use-category-rows";
import { TreeGuide } from "./tree-guide";

export const NameCell = ({ row }: { row: CategoryRow }) => {
  const locale = useLocale();
  const dictionary = useDictionary(categoryDictionary);
  const { category, parent, kind, isOpen, isLast } = row;
  const toggle = useCategoryExpanded((state) => state.toggle);

  return (
    <div className="tree-name">
      {kind === "child" && <TreeGuide isLast={isLast} />}
      {kind === "root" && (
        <button
          type="button"
          className={clsx("tree-toggle", isOpen && "is-open")}
          disabled={category.childrenCount === 0}
          onClick={() => toggle(category.id)}
        >
          <ChevronRight size={ICON_SIZE.small} strokeWidth={ICON_STROKE.bold} />
        </button>
      )}
      <CategoryMedia mediaType={category.mediaType} emoji={category.emoji} picture={category.picture} />
      <div className="tree-name-text">
        {kind === "flat" && parent && <div className="tree-name-path">{displayName(parent, locale)} ›</div>}
        <div className="tree-name-main">{displayName(category, locale)}</div>
        {!category.parentId && (
          <div className="tree-name-meta">
            {formatText(countLabel(category.childrenCount, dictionary.subcategoryNouns, locale), TEXT_CASE.hint)}
          </div>
        )}
      </div>
    </div>
  );
};

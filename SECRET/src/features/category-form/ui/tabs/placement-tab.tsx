import { categoryDictionary, type CategoryRoot } from "@/entities/category";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary, useLocale } from "@/shared/i18n";
import { countLabel, fillText, formatText } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { Field } from "@/shared/ui/form/field";
import { Dropdown, MenuItem, MenuScroll, MenuSeparator } from "@/shared/ui/overlays/dropdown";
import type { CategoryForm } from "../../model/use-category-form";

type PlacementTabProps = {
  form: CategoryForm;
  categoryId: string | undefined;
  childrenCount: number;
  roots: CategoryRoot[];
};

// Где категория в дереве
export const PlacementTab = ({ form, categoryId, childrenCount, roots }: PlacementTabProps) => {
  const locale = useLocale();
  const dictionary = useDictionary(categoryDictionary);

  // Себя в родители выбрать нельзя
  const parentOptions = roots.filter((root) => root.id !== categoryId);

  return childrenCount > 0 ? (
    <Field label={dictionary.parent}>
      <div className="text-muted">
        {formatText(
          fillText(dictionary.parentLocked, {
            items: countLabel(childrenCount, dictionary.subcategoryNouns, locale),
          }),
          TEXT_CASE.hint,
        )}
      </div>
    </Field>
  ) : (
    <form.Field name="parentId">
      {(field) => {
        const parent = roots.find((root) => root.id === field.state.value);
        return (
          <Field label={dictionary.parent}>
            <Dropdown
              label={parent ? `${parent.emoji ?? ""} ${displayName(parent, locale)}` : dictionary.noParent}
              variant="block"
            >
              {(close) => (
                <>
                  <MenuItem
                    checked={field.state.value === null}
                    onClick={() => {
                      field.handleChange(null);
                      close();
                    }}
                  >
                    {dictionary.noParent}
                  </MenuItem>
                  <MenuSeparator />
                  <MenuScroll>
                    {parentOptions.map((root) => (
                      <MenuItem
                        key={root.id}
                        checked={field.state.value === root.id}
                        onClick={() => {
                          field.handleChange(root.id);
                          close();
                        }}
                      >
                        <div className="emoji-icon">{root.emoji ?? "·"}</div>
                        {displayName(root, locale)}
                      </MenuItem>
                    ))}
                  </MenuScroll>
                </>
              )}
            </Dropdown>
          </Field>
        );
      }}
    </form.Field>
  );
};

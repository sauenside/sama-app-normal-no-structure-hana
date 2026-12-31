"use client";

import { useState, type ReactNode } from "react";
import { Eye, EyeOff, Lock, LockOpen, Pencil, Trash, X, type LucideIcon } from "lucide-react";
import type { ResourceBulkUpdate } from "@/shared/api/factories";
import { getApiErrorMessage, type ApiErrorMessages } from "@/shared/api/schemas";
import { commonDictionary, type Nouns } from "@/shared/config/dictionary";
import { ICON_SIZE } from "@/shared/config/icon";
import type { Locale } from "@/shared/config/locale";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary, useLocale, type Dictionaries } from "@/shared/i18n";
import { formatText, quote, fillText, countLabel } from "@/shared/lib/formatters";
import type { SelectionStore } from "@/shared/lib/stores";
import type { Visibility } from "@/shared/lib/visibility";
import { Button } from "../controls/button";
import { Dropdown, MenuItem, MenuSection, MenuSeparator } from "../overlays/dropdown";
import { toast } from "../overlays/toast";
import "./resource-kit.css";

// Достаточно того, что есть у мутаций React Query. Промис, а не колбэки mutate:
// уведомление о результате придёт, даже если меню успели закрыть
type MutationLike<TVariables> = {
  mutateAsync: (variables: TVariables) => Promise<unknown>;
  isPending: boolean;
};

type ActionsContext<T> = {
  items: T[];
  single: T | undefined;
  close: () => void;
};

// Массовое изменение выбранных записей
export type BulkAction<T = unknown, TPatch = Partial<Visibility>> = {
  label: string;
  // Итог для уведомления: «показано в каталоге: 3 категории»
  doneLabel: string;
  icon: LucideIcon;
  patch: TPatch;
  // Каким записям действие подходит; не передано — любым
  guard?: {
    isAllowed: (item: T) => boolean;
    // Подсказка у недоступного пункта, например «только отзывы»
    hint: string;
  };
};

type ResourceActionsMenuConfig<T extends { id: string }, P, TPatch> = {
  useSelection: SelectionStore<T>;
  useBulkUpdate: () => MutationLike<ResourceBulkUpdate<TPatch>>;
  useBulkDelete: () => MutationLike<string[]>;
  // Какие записи удалить нельзя и почему; не передано — удалить можно любую
  deleteGuard?: {
    isDeletable: (item: T) => boolean;
  };
  // Хук: подписи на языке панели
  useBulkActions: () => BulkAction<T, TPatch>[];
  // Название строки, чтобы перечислить, какие записи мешают удалению
  getLabel: (item: T, locale: Locale) => string;
  dictionary: Dictionaries<{
    nouns: Nouns;
    // Тексты ошибок ресурса по коду ответа API
    errors: ApiErrorMessages;
    // Правило для deleteGuard, например «удалить можно только категории без подкатегорий»
    deleteRule?: string;
  }>;
  // Свои пункты ресурса после «Редактировать», например «Добавить подкатегорию»
  renderExtraItems?: (context: ActionsContext<T>, props: P) => ReactNode;
};

const MAX_LISTED = 3;

// Одно уведомление на меню: новое действие заменяет прежнее
const TOAST_ID = "resource-actions";

const listLabels = (labels: string[], locale: Locale) => {
  const list = labels
    .slice(0, MAX_LISTED)
    .map((label) => quote(label))
    .join(", ");
  const count = labels.length - MAX_LISTED;
  return count > 0 ? fillText(commonDictionary[locale].actions.andMore, { list, count }) : list;
};

export const useCatalogActions = (): BulkAction[] => {
  const { actions } = useDictionary(commonDictionary);

  return [
    {
      label: actions.showInCatalog,
      doneLabel: actions.showInCatalogDone,
      icon: Eye,
      patch: { isEnabled: true },
    },
    {
      label: actions.hideFromCatalog,
      doneLabel: actions.hideFromCatalogDone,
      icon: EyeOff,
      patch: { isEnabled: false },
    },
  ];
};

export const useVisibilityActions = (): BulkAction[] => {
  const { actions } = useDictionary(commonDictionary);

  return [
    ...useCatalogActions(),
    { label: actions.open, doneLabel: actions.openDone, icon: LockOpen, patch: { isActive: true } },
    { label: actions.close, doneLabel: actions.closeDone, icon: Lock, patch: { isActive: false } },
  ];
};

// Для записей, которые можно только показать или скрыть
export const useDisplayActions = (): BulkAction[] => {
  const { actions } = useDictionary(commonDictionary);

  return [
    { label: actions.show, doneLabel: actions.showDone, icon: Eye, patch: { isEnabled: true } },
    { label: actions.hide, doneLabel: actions.hideDone, icon: EyeOff, patch: { isEnabled: false } },
  ];
};

export const createResourceActionsMenu = <
  T extends { id: string },
  P extends object = object,
  TPatch = Partial<Visibility>,
>({
  useSelection,
  useBulkUpdate,
  useBulkDelete,
  deleteGuard,
  useBulkActions,
  getLabel,
  dictionary,
  renderExtraItems,
}: ResourceActionsMenuConfig<T, P, TPatch>) => {
  type MenuProps = { onEdit: (id: string) => void } & P;

  const Content = ({ props, close }: { props: MenuProps; close: () => void }) => {
    const locale = useLocale();
    const common = useDictionary(commonDictionary);
    const { nouns, errors, deleteRule } = useDictionary(dictionary);
    const { selected, clear, deselect } = useSelection();
    const bulkActions = useBulkActions();
    const bulkUpdate = useBulkUpdate();
    const bulkDelete = useBulkDelete();
    const [confirming, setConfirming] = useState(false);

    const items = [...selected.values()];
    const ids = items.map((item) => item.id);
    const single = items.length === 1 ? items[0] : undefined;
    const counted = countLabel(items.length, nouns.nominative, locale);

    const finish = () => {
      clear();
      close();
    };

    // Успех — уведомление и сброс выделения, ошибка — уведомление, выделение остаётся для повтора
    const run = (action: Promise<unknown>, doneLabel: string) => {
      toast.dismiss(TOAST_ID);
      action
        .then(() => {
          toast.success(`${doneLabel}: ${counted}`, { id: TOAST_ID });
          finish();
        })
        .catch((error: unknown) =>
          toast.error(common.actions.failed, { id: TOAST_ID, text: getApiErrorMessage(error, locale, errors) }),
        );
    };

    // Удаление атомарное: пока среди выбранных есть неудаляемые, не удаляется ничего — предупреждаем сразу
    const startDelete = () => {
      const blocked = deleteGuard ? items.filter((item) => !deleteGuard.isDeletable(item)) : [];
      if (!deleteGuard || blocked.length === 0) return setConfirming(true);

      const title =
        items.length === 1
          ? common.actions.notDeletable
          : fillText(common.actions.notDeletableCount, { count: blocked.length, total: items.length });
      const labels = blocked.map((item) => getLabel(item, locale));

      toast.warning(title, {
        id: TOAST_ID,
        text: [deleteRule, listLabels(labels, locale)].filter(Boolean).join(": "),
        actions:
          blocked.length < items.length
            ? [{ label: common.actions.deselect, onClick: () => deselect(blocked.map((item) => item.id)) }]
            : undefined,
      });
      close();
    };

    if (confirming) {
      return (
        <div className="resource-delete-confirm">
          <div>
            {formatText(
              fillText(common.actions.removeQuestion, { items: countLabel(items.length, nouns.accusative, locale) }),
              TEXT_CASE.label,
            )}
          </div>
          <div className="resource-delete-confirm-actions">
            <Button size="sm" onClick={close}>
              {common.cancel}
            </Button>
            <Button
              size="sm"
              variant="danger"
              disabled={bulkDelete.isPending}
              onClick={() => run(bulkDelete.mutateAsync(ids), common.actions.removeDone)}
            >
              {fillText(common.actions.removeCount, { count: items.length })}
            </Button>
          </div>
        </div>
      );
    }

    return (
      <>
        <MenuSection>{fillText(common.actions.selected, { items: counted })}</MenuSection>
        <MenuItem
          icon={<Pencil size={ICON_SIZE.small} />}
          disabled={!single}
          hint={single ? undefined : common.actions.singleOnly}
          onClick={() => {
            if (single) props.onEdit(single.id);
            close();
          }}
        >
          {common.edit}
        </MenuItem>
        {renderExtraItems?.({ items, single, close }, props)}
        <MenuSeparator />
        {bulkActions.map(({ label, doneLabel, icon: Icon, patch, guard }) => {
          const allowed = !guard || items.every(guard.isAllowed);

          return (
            <MenuItem
              key={label}
              icon={<Icon size={ICON_SIZE.small} />}
              disabled={!allowed || bulkUpdate.isPending}
              hint={allowed ? undefined : guard.hint}
              onClick={() => run(bulkUpdate.mutateAsync({ ids, ...patch }), doneLabel)}
            >
              {label}
            </MenuItem>
          );
        })}
        <MenuSeparator />
        <MenuItem icon={<X size={ICON_SIZE.small} />} hint="Esc" onClick={finish}>
          {common.actions.clear}
        </MenuItem>
        <MenuItem icon={<Trash size={ICON_SIZE.small} />} danger onClick={startDelete}>
          {common.actions.remove}
        </MenuItem>
      </>
    );
  };

  const ResourceActionsMenu = (props: MenuProps) => {
    const common = useDictionary(commonDictionary);
    const count = useSelection((state) => state.selected.size);

    return (
      <Dropdown
        label={count ? fillText(common.actions.titleCount, { count }) : common.actions.title}
        disabled={count === 0}
        active={count > 0}
      >
        {(close) => <Content props={props} close={close} />}
      </Dropdown>
    );
  };

  return ResourceActionsMenu;
};

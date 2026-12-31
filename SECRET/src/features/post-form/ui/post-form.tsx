"use client";

import { useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import { MediaThumb, type MediaGalleryRender } from "@/entities/media";
import {
  displayTitle,
  postDictionary,
  useCreatePost,
  useUpdatePost,
  type Post,
} from "@/entities/post";
import { useEnabledLocales } from "@/entities/settings";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { useDictionary, useLocale } from "@/shared/i18n";
import { fillText, quote } from "@/shared/lib/formatters";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { FIELD_TAB, FORM_TABS, getFieldLabels, getTabWarnings } from "../model/form-tabs.config";
import { toFormValues, toPostInput, type PostFormValues } from "../model/post-form.schema";
import { usePostForm } from "../model/use-post-form";
import { MainTab } from "./tabs/main-tab";
import { PicturesTab } from "./tabs/pictures-tab";
import { VisibilityTab } from "./tabs/visibility-tab";

type PostFormProps = {
  // Есть — изменение, нет — создание
  post: Post | undefined;
  renderMediaGallery: MediaGalleryRender;
  // После сохранения: получает сохранённую публикацию
  onSaved: (post: Post) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Форма публикации на странице: создание и изменение
export const PostForm = ({ post, renderMediaGallery, onSaved, onCancel }: PostFormProps) => {
  const panelLocale = useLocale();
  const dictionary = useDictionary(postDictionary);
  const common = useDictionary(commonDictionary);
  const createPost = useCreatePost();
  const updatePost = useUpdatePost();
  const [locale, setLocale] = useState<Locale>(panelLocale);
  const enabledLocales = useEnabledLocales();

  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(() => toFormValues(post), [post]);
  const form = usePostForm(initialValues);
  const values = useStore(form.store, (state) => state.values);
  const title = displayTitle(values, panelLocale);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    // У новой публикации показывать во вкладке «информация» ещё нечего
    tabs: FORM_TABS.filter((item) => post || item !== "info"),
    tabLabels: dictionary.tabs,
    initialTab: "main",
    warnings: getTabWarnings(values),
    fieldTab: FIELD_TAB,
    fieldLabels: getFieldLabels(panelLocale),
    serverErrors: toServerFieldErrors,
    errorMessages: dictionary.errors,
    savedMessage: post ? fillText(common.saved, { name: quote(title) }) : fillText(dictionary.created, { name: quote(title) }),
    save: (formValues: PostFormValues) => {
      const input = toPostInput(formValues);
      return post ? updatePost.mutateAsync({ id: post.id, input }) : createPost.mutateAsync(input);
    },
    onSaved,
  });

  return (
    <TabbedForm
      controller={controller}
      title={title}
      media={<MediaThumb media={values.pictures.at(0) ?? null} size="md" />}
      submitLabel={post ? common.save : common.create}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: <MainTab form={form} locale={locale} onLocaleChange={setLocale} enabledLocales={enabledLocales} />,
        pictures: <PicturesTab form={form} renderMediaGallery={renderMediaGallery} />,
        visibility: <VisibilityTab form={form} />,
        info: post && <RecordInfo record={post} />,
      }}
    />
  );
};

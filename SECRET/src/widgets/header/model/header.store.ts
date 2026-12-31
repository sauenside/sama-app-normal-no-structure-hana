"use client";

import { useEffect } from "react";
import { create } from "zustand";

type HeaderTitle = { title: string; backHref?: string };

const useHeaderStore = create<{ custom: HeaderTitle | null }>()(() => ({ custom: null }));

export const useCustomHeaderTitle = () => useHeaderStore((state) => state.custom);

export const useHeaderTitle = (title: string, backHref?: string) => {
  useEffect(() => {
    useHeaderStore.setState({ custom: { title, backHref } });
    return () => useHeaderStore.setState({ custom: null });
  }, [title, backHref]);
};

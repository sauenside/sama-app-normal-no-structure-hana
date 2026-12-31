"use client";

import { useState } from "react";
import { copyText } from "@/shared/lib/copy-text";
import { useLocale } from "@/shared/providers";
import { Button } from "@/shared/ui/controls/button";

type CopyButtonProps = {
  value: string;
  children: string;
};

export const CopyButton = ({ value, children }: CopyButtonProps) => {
  const { dictionary } = useLocale();
  const [isCopied, setIsCopied] = useState(false);

  const copy = async () => setIsCopied(await copyText(value));

  return <Button onClick={() => void copy()}>{isCopied ? dictionary.copied : children}</Button>;
};

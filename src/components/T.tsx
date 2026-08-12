"use client";

import { useLanguage } from "./LanguageProvider";
import type { Copy, HtmlCopy } from "@/lib/i18n";

export function T({ copy }: { copy: Copy }) {
  const { t } = useLanguage();
  return <>{t(copy)}</>;
}

export function TH({
  copy,
  as: Tag = "span",
  className,
}: {
  copy: HtmlCopy;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
}) {
  const { t } = useLanguage();
  return (
    <Tag
      className={className}
      dangerouslySetInnerHTML={{ __html: t(copy) }}
    />
  );
}

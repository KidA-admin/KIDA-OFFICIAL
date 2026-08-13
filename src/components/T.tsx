"use client";

import { createElement } from "react";
import { useLanguage } from "./LanguageProvider";
import type { Copy, HtmlCopy } from "@/lib/i18n";

export function T({ copy }: { copy: Copy }) {
  const { t } = useLanguage();
  return <>{t(copy)}</>;
}

export function TH({
  copy,
  as = "span",
  className,
}: {
  copy: HtmlCopy;
  as?: React.ElementType;
  className?: string;
}) {
  const { t } = useLanguage();
  return createElement(as, {
    className,
    dangerouslySetInnerHTML: { __html: t(copy) },
  });
}

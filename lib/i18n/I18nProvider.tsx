"use client";

import { useEffect } from "react";
import { I18nextProvider } from "react-i18next";

import i18n from "./i18n";

type Props = {
  lang?: string;
  children: React.ReactNode;
};

export function I18nProvider({ lang, children }: Props) {
  useEffect(() => {
    if (lang && i18n.language !== lang) {
      i18n.changeLanguage(lang).catch((err) => {
        console.error("i18n changeLanguage error:", err);
      });
    }
  }, [lang]);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}

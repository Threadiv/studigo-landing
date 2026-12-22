import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Lang } from "../types/content";

export function useCurrentLang(): Lang {
  const { i18n } = useTranslation();
  return i18n.language === "en" ? "en" : "bn";
}

export function useDocumentLang(): void {
  const lang = useCurrentLang();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
}

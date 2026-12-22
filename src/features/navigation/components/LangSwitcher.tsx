import React from "react";
import { useTranslation } from "react-i18next";
import { useCurrentLang } from "../../../shared/hooks/useDocumentLang";
import { Lang } from "../../../shared/types/content";
import { ToggleGroup, ToggleGroupItem } from "../../../shared/ui";

export const LangSwitcher: React.FC = React.memo(() => {
  const { t, i18n } = useTranslation("common");
  const lang = useCurrentLang();

  const handleValueChange = (next: string) => {
    if (next === "bn" || next === "en") {
      i18n.changeLanguage(next as Lang);
    }
  };

  return (
    <ToggleGroup
      type="single"
      value={lang}
      onValueChange={handleValueChange}
      aria-label={t("a11y.languageSwitcher")}
      className="bg-transparent p-0 gap-1"
    >
      <ToggleGroupItem
        value="bn"
        size="sm"
        className="h-8 px-2.5 text-xs font-semibold rounded-md bg-transparent text-muted-foreground data-[state=on]:bg-accent data-[state=on]:text-brand"
      >
        বাংলা
      </ToggleGroupItem>
      <ToggleGroupItem
        value="en"
        size="sm"
        className="h-8 px-2.5 text-xs font-semibold rounded-md bg-transparent text-muted-foreground data-[state=on]:bg-accent data-[state=on]:text-brand"
      >
        EN
      </ToggleGroupItem>
    </ToggleGroup>
  );
});

LangSwitcher.displayName = "LangSwitcher";

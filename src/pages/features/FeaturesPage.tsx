import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Database, KeyRound, Shield } from "lucide-react";
import { useTranslation } from "react-i18next";
import { FeatureGroup, SecurityItem } from "../../shared/types/content";
import { SectionHeader, Separator } from "../../shared/ui";

const SECURITY_ICONS = [KeyRound, Shield, Database];

const FeaturesPage: React.FC = () => {
  const { t } = useTranslation(["pages", "common"]);
  const groups = t("featuresPage.groups", {
    ns: "pages",
    returnObjects: true,
  }) as FeatureGroup[];
  const securityItems = t("featuresPage.securityItems", {
    ns: "pages",
    returnObjects: true,
  }) as SecurityItem[];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col gap-12">
      <SectionHeader
        as="h1"
        title={t("featuresPage.title", { ns: "pages" })}
        subtitle={t("featuresPage.subtitle", { ns: "pages" })}
      />

      <Separator />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {groups.map((group) => (
          <div
            key={group.title}
            className="flex flex-col gap-4 border-l border-border/70 pl-5"
          >
            <h2 className="text-xl font-bold text-foreground">{group.title}</h2>
            <ul className="flex flex-col gap-3">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-muted-foreground"
                >
                  <CheckCircle2
                    className="size-4 text-teacher shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <Separator />

      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h2 className="text-xl font-bold text-foreground">
            {t("featuresPage.securityTitle", { ns: "pages" })}
          </h2>
          <Link
            to="/privacy-policy"
            className="text-sm font-semibold text-brand hover:text-brand-dark inline-flex items-center gap-1"
          >
            {t("nav.privacy", { ns: "common" })}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {securityItems.map((sec, idx) => {
            const Icon = SECURITY_ICONS[idx] || Shield;
            return (
              <div key={sec.title} className="flex flex-col gap-2">
                <Icon className="size-5 text-brand" aria-hidden="true" />
                <h3 className="text-sm font-bold text-foreground">
                  {sec.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {sec.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FeaturesPage;

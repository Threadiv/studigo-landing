import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { RoleFeatureCard, RoleKey } from "../../../shared/types/content";
import {
  SectionHeader,
  Separator,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../../shared/ui";

const ROLE_KEYS: RoleKey[] = ["admin", "teacher", "student"];

export const RolesSection: React.FC = () => {
  const { t } = useTranslation("home");
  const [activeRole, setActiveRole] = useState<RoleKey>("teacher");

  return (
    <section className="perf-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Tabs
        value={activeRole}
        onValueChange={(val) => setActiveRole(val as RoleKey)}
        className="flex flex-col gap-8"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <SectionHeader title={t("roles.title")} className="max-w-xl" />

          <TabsList className="h-auto flex-wrap bg-transparent p-0 gap-1.5 sm:gap-2">
            {ROLE_KEYS.map((key) => (
              <TabsTrigger
                key={key}
                value={key}
                className="text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-full bg-transparent shadow-none text-muted-foreground hover:text-foreground hover:bg-white/45 data-[state=active]:bg-white/75 data-[state=active]:backdrop-blur-md data-[state=active]:text-brand data-[state=active]:shadow-none transition-colors"
              >
                {t(`roles.tabs.${key}`)}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <Separator />

        {ROLE_KEYS.map((key) => {
          const cards = t(`roles.data.${key}`, {
            returnObjects: true,
          }) as RoleFeatureCard[];
          return (
            <TabsContent key={key} value={key} className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {cards.map((item, idx) => (
                  <div key={item.title} className="flex flex-col gap-2">
                    <span className="text-xs font-bold text-brand tracking-wider">
                      0{idx + 1}
                    </span>
                    <h3 className="text-base font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </section>
  );
};

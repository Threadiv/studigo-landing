import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { StudigoPhone } from "../../features/phone-simulator";
import { PhoneAppMode, StudioGuideItem } from "../../shared/types/content";
import { SectionHeader, Separator } from "../../shared/ui";

const StudioPage: React.FC = () => {
  const { t } = useTranslation("pages");
  const [target, setTarget] = useState<{ app: PhoneAppMode; screen: string }>({
    app: "teacher",
    screen: "home",
  });

  const guides = t("studioPage.guides", {
    returnObjects: true,
  }) as StudioGuideItem[];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col gap-10">
      <SectionHeader
        as="h1"
        title={t("studioPage.title")}
        subtitle={t("studioPage.subtitle")}
      />

      <Separator />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 flex justify-center">
          <StudigoPhone
            externalApp={target.app}
            externalScreen={target.screen}
            onSyncExternal={(app) => setTarget((prev) => ({ ...prev, app }))}
          />
        </div>

        <div className="lg:col-span-6 flex flex-col divide-y divide-border/70">
          <h2 className="text-lg font-bold text-foreground pb-3">
            {t("studioPage.guideTitle")}
          </h2>
          {guides.map((guide) => (
            <button
              key={`${guide.app}-${guide.screen}`}
              type="button"
              onClick={() =>
                setTarget({ app: guide.app, screen: guide.screen })
              }
              className="w-full text-left py-4 px-2 hover:bg-white/50 transition cursor-pointer flex flex-col gap-1 rounded-lg"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm sm:text-base font-bold text-foreground">
                  {guide.title}
                </h3>
                <ArrowRight
                  className="size-4 text-brand shrink-0"
                  aria-hidden="true"
                />
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {guide.desc}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudioPage;

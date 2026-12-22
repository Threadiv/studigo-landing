import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SITE_CONFIG } from "../../../shared/config/site";
import { useWhatsAppModal } from "../../../shared/context/WhatsAppModalContext";
import { WhatsAppIcon } from "../../../shared/icons/WhatsAppIcon";
import { StepItem } from "../../../shared/types/content";
import { Button, SectionHeader, Separator } from "../../../shared/ui";

export const StepsSection: React.FC = React.memo(() => {
  const { t } = useTranslation(["home", "common"]);
  const { openModal } = useWhatsAppModal();
  const steps = t("steps.items", {
    ns: "home",
    returnObjects: true,
  }) as StepItem[];

  return (
    <section className="perf-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Separator className="mb-14" />

      <div className="max-w-4xl mx-auto flex flex-col items-center gap-10">
        <SectionHeader
          title={t("steps.title", { ns: "home" })}
          subtitle={t("ctaBanner.sub", { ns: "home" })}
          centered
        />

        <div className="relative w-full">
          {/* Desktop horizontal animated connector */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-6 left-[16.66%] right-[16.66%] h-0.5 rounded-full bg-border/60 step-line-flow"
          />

          {/* Mobile vertical connector */}
          <div
            aria-hidden="true"
            className="md:hidden absolute top-6 bottom-6 left-6 w-0.5 rounded-full bg-gradient-to-b from-brand/35 via-brand/20 to-accent-orange/35"
          />

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 relative">
            {steps.map((step) => (
              <li
                key={step.num}
                className="group flex md:flex-col items-center md:text-center gap-5 md:gap-4"
              >
                <div className="relative z-10 size-12 rounded-full bg-white/85 backdrop-blur-md text-brand font-bold text-sm flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <span>{step.num}</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-foreground transition-colors duration-200 group-hover:text-brand">
                  {step.title}
                </h3>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col items-center gap-4 w-full pt-2">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto">
            <Button asChild size="lg">
              <Link to="/pilot">
                {t("ctaBanner.btnPilot", { ns: "home" })}
                <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              type="button"
              variant="whatsapp"
              size="lg"
              onClick={openModal}
            >
              <WhatsAppIcon data-icon="inline-start" />
              {t("ctaBanner.btnWa", { ns: "home" })}
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-muted-foreground">
            <a
              href={`tel:${SITE_CONFIG.helpline}`}
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
            >
              <Phone className="size-3.5 text-brand" aria-hidden="true" />
              <span>{SITE_CONFIG.helpline}</span>
            </a>
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
            >
              <Mail className="size-3.5 text-brand" aria-hidden="true" />
              <span>{SITE_CONFIG.supportEmail}</span>
            </a>
            <Link
              to="/contact"
              className="font-semibold text-brand hover:text-brand-dark transition-colors"
            >
              {t("nav.contact", { ns: "common" })}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
});

StepsSection.displayName = "StepsSection";

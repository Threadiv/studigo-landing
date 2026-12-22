import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { StudigoPhone } from "../../../features/phone-simulator";
import { useWhatsAppModal } from "../../../shared/context/WhatsAppModalContext";
import { WhatsAppIcon } from "../../../shared/icons/WhatsAppIcon";
import { Button, Separator } from "../../../shared/ui";

export const HeroSection: React.FC = () => {
  const { t } = useTranslation("home");
  const { openModal } = useWhatsAppModal();
  const trustItems = t("hero.trust", { returnObjects: true }) as string[];

  return (
    <section className="pt-8 sm:pt-12 lg:pt-16 pb-4 sm:pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6 sm:gap-7 text-center lg:text-left">
            <div className="flex flex-col gap-5 sm:gap-6">
              <h1 className="text-[1.85rem] leading-[1.36] sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-extrabold text-brand-deep sm:leading-[1.3] tracking-tight py-0.5">
                {t("hero.title1")}{" "}
                <span className="bg-gradient-to-r from-brand via-[#6C2BD9] to-accent-orange bg-clip-text text-transparent">
                  {t("hero.titleHighlight")}
                </span>{" "}
                {t("hero.title2")}
              </h1>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
                {trustItems.map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-[13px] font-medium text-muted-foreground leading-snug"
                  >
                    <CheckCircle2
                      className="size-4 text-teacher shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-4">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link to="/pilot">
                  {t("hero.ctaPilot")}
                  <ArrowRight data-icon="inline-end" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                type="button"
                variant="whatsapp"
                size="lg"
                onClick={openModal}
                className="w-full sm:w-auto"
              >
                <WhatsAppIcon data-icon="inline-start" />
                {t("hero.ctaWa")}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <StudigoPhone />
          </div>
        </div>
      </div>
    </section>
  );
};

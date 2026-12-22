import React from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { PilotForm } from "../../features/inquiries";
import { FaqItem } from "../../shared/types/content";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  SectionHeader,
  Separator,
} from "../../shared/ui";

const VALID_TYPES = ["School", "College", "Kindergarten", "Madrasa"];

const PilotPage: React.FC = () => {
  const { t } = useTranslation("pilot");
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const typeParam = params.get("type") || "";
  const initialInstitutionType = VALID_TYPES.includes(typeParam)
    ? typeParam
    : undefined;

  const faqs = t("faqs", { returnObjects: true }) as FaqItem[];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col gap-12">
      <SectionHeader
        as="h1"
        centered
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <Separator />

      <PilotForm initialInstitutionType={initialInstitutionType} />

      <Separator />

      <section aria-labelledby="faq-heading" className="flex flex-col gap-4">
        <h2 id="faq-heading" className="text-2xl font-bold text-foreground">
          {t("faqTitle")}
        </h2>
        <Accordion type="single" collapsible defaultValue="faq-0">
          {faqs.map((item, idx) => (
            <AccordionItem key={item.q} value={`faq-${idx}`}>
              <AccordionTrigger className="text-left text-sm sm:text-base font-semibold text-foreground hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
};

export default PilotPage;

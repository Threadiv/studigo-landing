import React from "react";
import { Lock, Mail, MapPin, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  ContactInquiryForm,
  QuickWhatsAppCard,
} from "../../features/inquiries";
import { SITE_CONFIG } from "../../shared/config/site";
import { useCurrentLang } from "../../shared/hooks/useDocumentLang";
import { WhatsAppIcon } from "../../shared/icons/WhatsAppIcon";
import { buildDemoWhatsAppUrl } from "../../shared/lib/whatsapp";
import { SectionHeader, Separator } from "../../shared/ui";

const ContactPage: React.FC = () => {
  const { t } = useTranslation("pages");
  const lang = useCurrentLang();
  const defaultWaUrl = buildDemoWhatsAppUrl(lang, "School");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col gap-12">
      <SectionHeader
        as="h1"
        title={t("contactPage.aboutTitle")}
        subtitle={t("contactPage.aboutDesc")}
        className="max-w-none"
      />

      <Separator />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-start">
        <QuickWhatsAppCard />
        <div className="md:border-l md:border-border/60 md:pl-8 lg:pl-10">
          <ContactInquiryForm />
        </div>
      </div>

      <Separator />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        <a
          href={`tel:${SITE_CONFIG.helpline}`}
          className="py-2 flex items-center gap-4 hover:opacity-80 transition"
        >
          <div className="size-10 rounded-lg bg-brand-soft text-brand flex items-center justify-center shrink-0">
            <Phone className="size-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">
              {t("contactPage.helpline")}
            </p>
            <p className="text-base font-bold text-foreground">
              {SITE_CONFIG.helpline}
            </p>
          </div>
        </a>

        <a
          href={defaultWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2 flex items-center gap-4 hover:opacity-80 transition"
        >
          <div className="size-10 rounded-lg bg-whatsapp/15 text-whatsapp flex items-center justify-center shrink-0">
            <WhatsAppIcon className="size-5" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">
              {t("contactPage.whatsapp")}
            </p>
            <p className="text-base font-bold text-foreground">
              {SITE_CONFIG.whatsappDisplay}
            </p>
          </div>
        </a>

        <div className="py-2 flex flex-col gap-2.5 text-sm sm:col-span-2 lg:col-span-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <Mail className="size-4 text-brand shrink-0" aria-hidden="true" />
            <span className="text-muted-foreground">
              {t("contactPage.supportEmail")}:
            </span>
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="font-semibold text-foreground hover:text-brand break-all sm:break-normal"
            >
              {SITE_CONFIG.supportEmail}
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Lock className="size-4 text-brand shrink-0" aria-hidden="true" />
            <span className="text-muted-foreground">
              {t("contactPage.privacyEmail")}:
            </span>
            <a
              href={`mailto:${SITE_CONFIG.privacyEmail}`}
              className="font-semibold text-foreground hover:text-brand break-all sm:break-normal"
            >
              {SITE_CONFIG.privacyEmail}
            </a>
          </div>
          <div className="flex items-start gap-2.5">
            <MapPin
              className="size-4 text-brand shrink-0 mt-1"
              aria-hidden="true"
            />
            <span className="text-muted-foreground">
              {t("contactPage.locationVal")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

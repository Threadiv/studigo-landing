import React from "react";
import { useTranslation } from "react-i18next";
import {
  PRIVACY_META,
  PRIVACY_SECTIONS,
  PrivacyTocSidebar,
  PrivacyTocStrip,
} from "../../features/legal";
import { SITE_CONFIG } from "../../shared/config/site";
import { Separator } from "../../shared/ui";

const PrivacyPolicyPage: React.FC = () => {
  const { t } = useTranslation("pages");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <PrivacyTocSidebar title={t("privacyPage.onThisPage")} />

        <article className="lg:col-span-9 max-w-3xl flex flex-col gap-8">
          <header className="flex flex-col gap-2.5 pb-6 border-b border-border/80">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {PRIVACY_META}
            </p>
            <PrivacyTocStrip />
          </header>

          {PRIVACY_SECTIONS.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="flex flex-col gap-3 scroll-mt-24"
            >
              <h2 className="text-lg font-bold text-foreground">
                {section.heading}
              </h2>
              {section.paragraphs?.map((text, idx) => (
                <p
                  key={idx}
                  className="text-sm text-muted-foreground leading-relaxed"
                >
                  {text}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc pl-5 flex flex-col gap-2 text-sm text-muted-foreground leading-relaxed">
                  {section.bullets.map((bullet) => (
                    <li key={bullet.lead}>
                      <strong className="text-foreground">{bullet.lead}</strong>{" "}
                      {bullet.text}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <Separator />

          <section
            id="pp-contact"
            className="flex flex-col gap-2 scroll-mt-24 pb-4"
          >
            <h2 className="text-base font-bold text-foreground">
              Privacy Contact
            </h2>
            <p className="text-sm text-muted-foreground">
              Email:{" "}
              <a
                href={`mailto:${SITE_CONFIG.privacyEmail}`}
                className="text-brand hover:underline font-medium"
              >
                {SITE_CONFIG.privacyEmail}
              </a>{" "}
              &nbsp;|&nbsp; General Support:{" "}
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="text-brand hover:underline font-medium"
              >
                {SITE_CONFIG.supportEmail}
              </a>{" "}
              &nbsp;|&nbsp; Location: Dhaka, Bangladesh
            </p>
          </section>
        </article>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;

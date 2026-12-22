import React from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SITE_CONFIG } from "../../../shared/config/site";
import { WhatsAppIcon } from "../../../shared/icons/WhatsAppIcon";
import { InstitutionItem } from "../../../shared/types/content";
import { StudigoLogo } from "../../../shared/ui";
import { NAV_ITEMS } from "./Header";

export const Footer: React.FC = React.memo(() => {
  const { t } = useTranslation(["common", "home"]);
  const institutions = t("institutions.items", {
    ns: "home",
    returnObjects: true,
  }) as InstitutionItem[];

  return (
    <footer
      className="relative z-10 bg-white/70 backdrop-blur-xl text-muted-foreground pt-14 mt-12 border-t border-border/50"
      style={{
        paddingBottom: "max(6rem, calc(env(safe-area-inset-bottom, 0px) + 5rem))",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-border/60">
          <div className="space-y-4">
            <StudigoLogo size="sm" lazy />
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {t("footer.desc", { ns: "common" })}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold text-foreground uppercase tracking-wider mb-3">
              {t("footer.links", { ns: "common" })}
            </h3>
            <ul className="space-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <Link to={item.path} className="hover:text-brand transition">
                    {t(item.labelKey, { ns: "common" })}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-foreground uppercase tracking-wider mb-3">
              {t("footer.inst", { ns: "common" })}
            </h3>
            <ul className="space-y-2 text-sm">
              {institutions.map((inst) => (
                <li key={inst.id}>
                  <Link
                    to={`/institutions?type=${inst.id}`}
                    className="hover:text-brand transition"
                  >
                    {inst.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5 text-sm">
            <h3 className="text-xs font-bold text-foreground uppercase tracking-wider mb-3">
              {t("footer.legal", { ns: "common" })}
            </h3>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
              <a href={`tel:${SITE_CONFIG.helpline}`} className="hover:text-brand transition">
                {SITE_CONFIG.helpline}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <WhatsAppIcon className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{SITE_CONFIG.whatsappDisplay}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="hover:text-brand transition"
              >
                {SITE_CONFIG.supportEmail}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
              <span>{t("footer.location", { ns: "common" })}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-xs text-muted-foreground">
          <p>{t("footer.rights", { ns: "common" })}</p>
          <Link to="/privacy-policy" className="hover:text-foreground transition">
            {t("nav.privacy", { ns: "common" })}
          </Link>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";

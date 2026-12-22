import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { NavItemConfig } from "../../../shared/types/content";
import { Button, StudigoLogo } from "../../../shared/ui";
import { LangSwitcher } from "./LangSwitcher";
import { MobileDrawer } from "./MobileDrawer";

export const NAV_ITEMS: NavItemConfig[] = [
  { key: "home", path: "/", labelKey: "nav.home" },
  { key: "features", path: "/features", labelKey: "nav.features" },
  { key: "studio", path: "/studio", labelKey: "nav.studio" },
  { key: "institutions", path: "/institutions", labelKey: "nav.institutions" },
  { key: "pilot", path: "/pilot", labelKey: "nav.pilot" },
  { key: "contact", path: "/contact", labelKey: "nav.contact" },
  { key: "privacy", path: "/privacy-policy", labelKey: "nav.privacy" },
];

export const Header: React.FC = () => {
  const { t } = useTranslation("common");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className="sticky top-0 z-40 bg-white/75 backdrop-blur-xl border-b border-border/60"
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-3">
          <StudigoLogo priority onClick={() => setMobileMenuOpen(false)} />

          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.key}
                to={item.path}
                exact={item.path === "/"}
                activeClassName="bg-white/75 backdrop-blur-md text-brand font-semibold"
                className="px-3.5 py-2 rounded-full text-sm font-medium whitespace-nowrap text-muted-foreground hover:text-foreground hover:bg-white/45 transition-colors"
              >
                {t(item.labelKey)}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <LangSwitcher />

            <Button asChild className="hidden sm:inline-flex">
              <Link to="/pilot">
                {t("nav.ctaPilot")}
                <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Link>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={t("a11y.toggleMenu")}
              aria-expanded={mobileMenuOpen}
              className="xl:hidden"
            >
              {mobileMenuOpen ? (
                <X aria-hidden="true" />
              ) : (
                <Menu aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>
      </header>

      <MobileDrawer
        open={mobileMenuOpen}
        navItems={NAV_ITEMS}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
};

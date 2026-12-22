import React from "react";
import { createPortal } from "react-dom";
import { NavLink } from "react-router-dom";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { NavItemConfig } from "../../../shared/types/content";
import { Button, StudigoLogo } from "../../../shared/ui";
import { cn } from "../../../shared/lib/utils";

interface MobileDrawerProps {
  open: boolean;
  navItems: NavItemConfig[];
  onClose: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = React.memo(
  ({ open, navItems, onClose }) => {
    const { t } = useTranslation("common");

    const content = (
      <div
        aria-hidden={!open}
        className={cn(
          "xl:hidden fixed inset-0 z-50 transition-visibility duration-300",
          open ? "pointer-events-auto visible" : "pointer-events-none invisible"
        )}
      >
        {/* Frosted backdrop */}
        <div
          onClick={onClose}
          className={cn(
            "fixed inset-0 bg-slate-900/20 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0"
          )}
        />

        {/* Right-to-left slide-out drawer */}
        <aside
          aria-label="Mobile navigation"
          className={cn(
            "fixed inset-y-0 right-0 z-50 flex w-[min(84vw,320px)] flex-col bg-white/85 backdrop-blur-2xl shadow-[-20px_0_50px_-15px_rgba(15,23,42,0.12)] transition-transform duration-300 ease-out",
            open ? "translate-x-0" : "translate-x-full"
          )}
          style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
        >
          <div className="flex items-center justify-between px-4 py-3.5">
            <StudigoLogo onClick={onClose} />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              tabIndex={open ? 0 : -1}
              onClick={onClose}
              aria-label={t("a11y.toggleMenu", { ns: "common" })}
            >
              <X aria-hidden="true" />
            </Button>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-2 flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.key}
                to={item.path}
                exact={item.path === "/"}
                tabIndex={open ? 0 : -1}
                onClick={onClose}
                activeClassName="bg-brand-soft/80 text-brand font-semibold"
                className="flex items-center w-full min-h-[44px] text-left px-4 py-2.5 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/70 transition-colors"
              >
                {t(item.labelKey, { ns: "common" })}
              </NavLink>
            ))}
          </nav>
        </aside>
      </div>
    );

    if (typeof document === "undefined") return content;
    return createPortal(content, document.body);
  }
);

MobileDrawer.displayName = "MobileDrawer";

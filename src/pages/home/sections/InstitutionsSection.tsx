import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Baby,
  Building2,
  CheckCircle2,
  MoonStar,
  School,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { InstitutionId, InstitutionItem } from "../../../shared/types/content";
import { SectionHeader } from "../../../shared/ui";

const INST_ICONS: Record<
  InstitutionId,
  React.ComponentType<{ className?: string }>
> = {
  school: School,
  college: Building2,
  kindergarten: Baby,
  madrasa: MoonStar,
};

const INST_STYLES: Record<
  InstitutionId,
  { iconColor: string; surface: string }
> = {
  school: {
    iconColor: "text-brand",
    surface: "from-[#EEF2FF]/95 via-white/95 to-white/90",
  },
  college: {
    iconColor: "text-accent-orange",
    surface: "from-[#FFF3E8]/95 via-white/95 to-white/90",
  },
  kindergarten: {
    iconColor: "text-guardian",
    surface: "from-[#EEF5FF]/95 via-white/95 to-white/90",
  },
  madrasa: {
    iconColor: "text-teacher",
    surface: "from-[#E6F6EE]/95 via-white/95 to-white/90",
  },
};

export const InstitutionsSection: React.FC = React.memo(() => {
  const { t } = useTranslation(["home", "common"]);
  const items = t("institutions.items", {
    ns: "home",
    returnObjects: true,
  }) as InstitutionItem[];

  const runwayRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    let rafId: number | null = null;

    const updateActive = () => {
      rafId = null;
      const section = runwayRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const totalScrollable = Math.max(1, rect.height - window.innerHeight);
      const scrolled = Math.max(0, Math.min(totalScrollable, -rect.top));
      const progress = scrolled / totalScrollable;
      const nextIdx = Math.min(
        items.length - 1,
        Math.floor(progress * items.length)
      );
      setActiveIndex(nextIdx);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [items.length]);

  const advanceCard = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      ref={runwayRef}
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[240vh]"
    >
      <div className="sticky top-16 sm:top-20 h-[calc(100dvh-5rem)] sm:h-[calc(100dvh-6rem)] flex flex-col gap-5 py-4 sm:py-6">
        <SectionHeader title={t("institutions.title", { ns: "home" })} />

        <div className="relative flex-1 w-full">
          {items.map((inst, idx) => {
            const Icon = INST_ICONS[inst.id];
            const style = INST_STYLES[inst.id];
            const depth = activeIndex - idx;
            const isActive = depth === 0;
            const isUpcoming = depth < 0;

            const inlineTransform = isUpcoming
              ? "translate3d(64px, 0, 0) scale(0.96)"
              : isActive
              ? "translate3d(0, 0, 0) scale(1)"
              : `translate3d(${-depth * 20}px, 0, 0) scale(${Math.max(
                  0.88,
                  1 - depth * 0.04
                )})`;

            const inlineOpacity = isUpcoming
              ? 0
              : isActive
              ? 1
              : Math.max(0.3, 1 - depth * 0.25);

            return (
              <div
                key={inst.id}
                aria-hidden={!isActive}
                onClick={advanceCard}
                style={{
                  transform: inlineTransform,
                  opacity: inlineOpacity,
                  zIndex: isUpcoming ? 0 : 20 - depth,
                }}
                className={`group absolute inset-0 rounded-3xl bg-gradient-to-br ${
                  style.surface
                } backdrop-blur-xl p-8 sm:p-12 lg:p-14 transition-all duration-500 ease-out flex flex-col justify-between gap-6 ${
                  isActive
                    ? "pointer-events-auto cursor-pointer"
                    : "pointer-events-none"
                }`}
              >
                <Icon
                  aria-hidden="true"
                  className={`absolute top-8 right-8 sm:top-12 sm:right-12 size-24 sm:size-36 ${style.iconColor} opacity-[0.11] pointer-events-none transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3`}
                />

                <div className="relative z-10 flex flex-col gap-3 max-w-2xl pr-20 sm:pr-32">
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                    {inst.role}
                  </p>
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
                    {inst.name}
                  </h3>
                  <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                    {inst.desc}
                  </p>
                </div>

                <ul className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-3xl">
                  {inst.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-foreground/90"
                    >
                      <CheckCircle2
                        className="size-4 sm:size-5 text-teacher shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="relative z-10 pt-2">
                  <Link
                    to={`/institutions?type=${inst.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-brand hover:text-accent-orange transition-colors"
                  >
                    {t("common.explore", { ns: "common" })}
                    <ArrowRight
                      className="size-4 sm:size-5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});

InstitutionsSection.displayName = "InstitutionsSection";

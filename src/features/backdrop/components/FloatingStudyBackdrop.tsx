import React, { useRef } from "react";
import { useCurrentLang } from "../../../shared/hooks/useDocumentLang";
import { usePointerParallax } from "../../../shared/hooks/usePointerParallax";
import { FloatingGlyphIcon } from "../../../shared/icons/glyphIcons";
import { FLOATING_GLYPHS } from "../data/glyphConfig";

export const FloatingStudyBackdrop: React.FC = React.memo(() => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lang = useCurrentLang();
  usePointerParallax(containerRef, 18);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
    >
      {FLOATING_GLYPHS.map((item) => (
        <div
          key={item.type}
          className={`absolute parallax-layer ${item.hideSm ? "hidden md:block" : ""}`}
          style={
            {
              top: item.top,
              left: item.left,
              right: item.right,
              "--depth": item.depth,
              "--rot": `${item.rot}deg`,
            } as React.CSSProperties
          }
        >
          <div
            className={`${item.driftClass} w-[56px] h-[56px] sm:w-[74px] sm:h-[74px] lg:w-[84px] lg:h-[84px] rounded-[15px] sm:rounded-[20px] border backdrop-blur-md shadow-[0_14px_30px_-10px_rgba(39,29,201,0.14)] flex flex-col items-center justify-center gap-0.5 sm:gap-1 opacity-[0.28] sm:opacity-[0.42] lg:opacity-[0.52] [&>svg]:w-6 [&>svg]:h-6 sm:[&>svg]:w-8 sm:[&>svg]:h-8 ${item.cardClass}`}
            style={
              {
                "--drift-dur": item.dur,
                "--drift-delay": item.delay,
              } as React.CSSProperties
            }
          >
            <FloatingGlyphIcon type={item.type} />
            <span className="text-[7.5px] sm:text-[9px] lg:text-[10px] font-bold tracking-tight whitespace-nowrap opacity-90">
              {lang === "bn" ? item.bn : item.en}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
});

FloatingStudyBackdrop.displayName = "FloatingStudyBackdrop";

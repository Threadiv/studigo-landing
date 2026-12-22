import React from "react";
import { Link } from "react-router-dom";
import { SITE_CONFIG } from "../config/site";

interface StudigoLogoProps {
  dark?: boolean;
  size?: "sm" | "md" | "lg";
  priority?: boolean;
  lazy?: boolean;
  onClick?: () => void;
}

export const StudigoLogo: React.FC<StudigoLogoProps> = React.memo(
  ({ dark = false, size = "md", priority = false, lazy = false, onClick }) => {
    const heightClass =
      size === "sm"
        ? "h-7 sm:h-8"
        : size === "lg"
        ? "h-9 sm:h-11"
        : "h-7 sm:h-9";

    return (
      <Link
        to="/"
        onClick={onClick}
        aria-label="Studigo Home"
        className={`inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-lg transition-opacity hover:opacity-90 ${
          dark ? "bg-white px-2.5 py-1.5" : ""
        }`}
      >
        <img
          src={SITE_CONFIG.logo.src}
          alt={SITE_CONFIG.logo.alt}
          width={SITE_CONFIG.logo.width}
          height={SITE_CONFIG.logo.height}
          loading={lazy ? "lazy" : undefined}
          {...(priority ? ({ fetchpriority: "high" } as Record<string, string>) : {})}
          className={`${heightClass} w-auto object-contain select-none`}
        />
      </Link>
    );
  }
);

StudigoLogo.displayName = "StudigoLogo";

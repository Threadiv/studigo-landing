import React from "react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  as?: "h1" | "h2";
  centered?: boolean;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = React.memo(
  ({ title, subtitle, as = "h2", centered = false, className = "" }) => {
    const alignClass = centered ? "text-center max-w-2xl mx-auto" : "max-w-2xl";
    const HeadingTag = as;
    const headingClass =
      as === "h1"
        ? "text-3xl sm:text-4xl font-bold tracking-tight text-foreground"
        : "text-2xl sm:text-3xl font-bold tracking-tight text-foreground";

    return (
      <div className={`${alignClass} ${className}`}>
        <HeadingTag className={headingClass}>{title}</HeadingTag>
        {subtitle && (
          <p className="text-muted-foreground mt-2.5 text-sm sm:text-base leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    );
  }
);

SectionHeader.displayName = "SectionHeader";

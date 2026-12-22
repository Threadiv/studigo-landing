import React from "react";
import { PRIVACY_CONTACT_TOC, PRIVACY_SECTIONS } from "../data/privacyPolicyData";

interface PrivacyTocProps {
  title: string;
}

const TOC_ITEMS = [
  ...PRIVACY_SECTIONS.map((s) => ({ id: s.id, label: s.tocLabel })),
  { id: PRIVACY_CONTACT_TOC.id, label: PRIVACY_CONTACT_TOC.tocLabel },
];

export const PrivacyTocSidebar: React.FC<PrivacyTocProps> = React.memo(
  ({ title }) => (
    <aside className="hidden lg:block lg:col-span-3">
      <div className="sticky top-24 border-l border-border/80 pl-4 py-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          {title}
        </p>
        <nav aria-label={title} className="flex flex-col gap-1">
          {TOC_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs font-medium text-muted-foreground hover:text-brand py-1 transition"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  )
);

PrivacyTocSidebar.displayName = "PrivacyTocSidebar";

export const PrivacyTocStrip: React.FC = React.memo(() => (
  <div className="flex lg:hidden gap-2 overflow-x-auto pb-1 pt-2 -mx-1 px-1">
    {TOC_ITEMS.map((item) => (
      <a
        key={item.id}
        href={`#${item.id}`}
        className="shrink-0 px-2.5 py-1 text-xs font-medium text-muted-foreground hover:text-brand border-b border-border/70"
      >
        {item.label}
      </a>
    ))}
  </div>
));

PrivacyTocStrip.displayName = "PrivacyTocStrip";

import React from "react";

export type FloatingGlyphType =
  | "books"
  | "globe"
  | "bell"
  | "chat"
  | "routine"
  | "exam"
  | "science"
  | "attendance"
  | "syllabus"
  | "abacus"
  | "backpack"
  | "phone"
  | "gradcap"
  | "homework"
  | "trophy"
  | "lightbulb";

interface FloatingGlyphIconProps {
  type: FloatingGlyphType;
}

export const FloatingGlyphIcon: React.FC<FloatingGlyphIconProps> = React.memo(
  ({ type }) => {
    switch (type) {
      case "books":
        return (
          <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
            <rect x="6" y="8" width="11" height="20" rx="2.5" fill="#F97316" transform="rotate(-10 11 18)" />
            <rect x="8.5" y="10" width="6" height="14" rx="1" fill="#FFEDD5" opacity="0.7" transform="rotate(-10 11 18)" />
            <rect x="13" y="7" width="11" height="21" rx="2.5" fill="#10B981" />
            <rect x="15.5" y="10" width="6" height="3" rx="1" fill="#D1FAE5" />
            <rect x="20" y="9" width="10" height="19" rx="2.5" fill="#3B82F6" transform="rotate(8 25 18)" />
            <rect x="22" y="12" width="5.5" height="2.5" rx="1" fill="#DBEAFE" transform="rotate(8 25 18)" />
          </svg>
        );
      case "globe":
        return (
          <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
            <defs>
              <radialGradient id="studigoGlobeGrad" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#7DD3FC" />
                <stop offset="65%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#0284C7" />
              </radialGradient>
            </defs>
            <circle cx="18" cy="18" r="13" fill="url(#studigoGlobeGrad)" />
            <path d="M11 12c2.5-1.8 6-1.5 7.5 0.8 1 1.6-0.8 3.2-2.2 4.2-1.2 0.9-0.8 2.6-2.5 3.1-2 0.6-3.8-1.4-4-3.7-0.2-1.8 0.2-3.6 1.2-4.4z" fill="#34D399" />
            <path d="M22 10c2.6 1.1 4.8 3.6 5.2 6.5 0.3 2.3-1.4 4.2-3.4 4.8-1.5 0.4-2.5-1-2.2-2.6 0.3-1.6-1.5-2.6-1.4-4.4 0.1-1.9 0.8-3.5 1.8-4.3z" fill="#10B981" />
            <path d="M15 24c1.8-0.8 4.4-0.6 5.8 0.7 1.1 1 0.5 2.7-1 3.3-2 0.8-4.5 0.4-5.7-1.1-0.6-0.8-0.3-2.3 0.9-2.9z" fill="#34D399" />
            <ellipse cx="13.5" cy="12" rx="3.2" ry="1.8" fill="#FFFFFF" opacity="0.35" transform="rotate(-25 13.5 12)" />
          </svg>
        );
      case "bell":
        return (
          <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
            <circle cx="18" cy="7.5" r="2.5" fill="#F59E0B" />
            <path d="M18 9c-5.5 0-9.5 4.2-9.5 9.8v4.2l-2.3 3c-0.5 0.7 0 1.7 0.9 1.7h21.8c0.9 0 1.4-1 0.9-1.7l-2.3-3v-4.2C27.5 13.2 23.5 9 18 9z" fill="#FBBF24" />
            <path d="M12.5 14c1-2.2 3-3.5 5.5-3.5" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M14.5 27.7a3.5 3.5 0 0 0 7 0h-7z" fill="#D97706" />
          </svg>
        );
      case "chat":
        return (
          <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
            <path d="M18 7C10.8 7 5 11.7 5 17.5c0 2.7 1.3 5.2 3.4 7L7 30l5.9-2.2c1.6 0.5 3.3 0.7 5.1 0.7 7.2 0 13-4.7 13-10.5S25.2 7 18 7z" fill="#34D399" />
            <path d="M18 7c5.5 0 10.2 2.8 12 6.8C27.8 10.8 23.3 9 18 9c-5.8 0-10.7 3.2-12.3 7.6C6.4 11.2 11.7 7 18 7z" fill="#A7F3D0" opacity="0.6" />
            <circle cx="13" cy="17.5" r="1.8" fill="#FFFFFF" />
            <circle cx="18" cy="17.5" r="1.8" fill="#FFFFFF" />
            <circle cx="23" cy="17.5" r="1.8" fill="#FFFFFF" />
          </svg>
        );
      case "routine":
        return (
          <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
            <circle cx="10" cy="10" r="4" fill="#F43F5E" />
            <circle cx="26" cy="10" r="4" fill="#F43F5E" />
            <path d="M11 28l-2 3M25 28l2 3" stroke="#E11D48" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="18" cy="19" r="11" fill="#FB7185" />
            <circle cx="18" cy="19" r="8.2" fill="#FFFFFF" />
            <path d="M18 13.5V19l4 2.5" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="18" cy="19" r="1.5" fill="#F43F5E" />
          </svg>
        );
      case "exam":
        return (
          <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
            <rect x="7" y="5" width="22" height="26" rx="4" fill="#FFFFFF" stroke="#C7D2FE" strokeWidth="1.5" />
            <rect x="10.5" y="21" width="15" height="2.2" rx="1.1" fill="#CBD5E1" />
            <rect x="10.5" y="25.5" width="10" height="2.2" rx="1.1" fill="#CBD5E1" />
            <text x="18" y="17.5" textAnchor="middle" fill="#EF4444" fontSize="11" fontWeight="800" fontFamily="sans-serif">
              A+
            </text>
          </svg>
        );
      case "science":
        return (
          <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
            <rect x="8" y="28" width="20" height="3.2" rx="1.6" fill="#0F766E" />
            <path d="M22 14a7 7 0 0 1 1 14H15" stroke="#14B8A6" strokeWidth="3" strokeLinecap="round" fill="none" />
            <rect x="14.5" y="7" width="6.5" height="13" rx="2" fill="#2563EB" transform="rotate(24 17 13)" />
            <rect x="10" y="22.5" width="11" height="2.6" rx="1.3" fill="#0EA5E9" />
            <circle cx="22.5" cy="18.5" r="2.5" fill="#F59E0B" />
          </svg>
        );
      case "attendance":
        return (
          <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
            <rect x="7" y="7" width="22" height="25" rx="4" fill="#F59E0B" />
            <rect x="10" y="10.5" width="16" height="18.5" rx="2" fill="#FFFFFF" />
            <rect x="13" y="4.5" width="10" height="5" rx="2" fill="#64748B" />
            <path d="M12.5 16l1.8 1.8 3.2-3.4" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <rect x="19" y="15.5" width="5" height="2" rx="1" fill="#CBD5E1" />
            <path d="M12.5 22.5l1.8 1.8 3.2-3.4" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <rect x="19" y="22" width="5" height="2" rx="1" fill="#CBD5E1" />
          </svg>
        );
      case "syllabus":
        return (
          <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
            <rect x="8" y="5" width="20" height="26" rx="3.5" fill="#8B5CF6" />
            <rect x="11" y="8" width="14" height="20" rx="2" fill="#FFFFFF" />
            <path d="M21 5v9l2-1.5L25 14V5h-4z" fill="#F97316" />
            <rect x="13.5" y="13" width="7" height="2" rx="1" fill="#C4B5FD" />
            <rect x="13.5" y="17.5" width="9" height="2" rx="1" fill="#C4B5FD" />
            <rect x="13.5" y="22" width="7" height="2" rx="1" fill="#C4B5FD" />
          </svg>
        );
      case "abacus":
        return (
          <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
            <rect x="5" y="7" width="26" height="22" rx="3.5" fill="none" stroke="#EF4444" strokeWidth="3" />
            <line x1="7" y1="13.5" x2="29" y2="13.5" stroke="#94A3B8" strokeWidth="1.6" />
            <line x1="7" y1="18.5" x2="29" y2="18.5" stroke="#94A3B8" strokeWidth="1.6" />
            <line x1="7" y1="23.5" x2="29" y2="23.5" stroke="#94A3B8" strokeWidth="1.6" />
            <circle cx="11.5" cy="13.5" r="2.3" fill="#3B82F6" />
            <circle cx="16.5" cy="13.5" r="2.3" fill="#3B82F6" />
            <circle cx="24.5" cy="13.5" r="2.3" fill="#F59E0B" />
            <circle cx="12" cy="18.5" r="2.3" fill="#10B981" />
            <circle cx="20.5" cy="18.5" r="2.3" fill="#EC4899" />
            <circle cx="25" cy="18.5" r="2.3" fill="#EC4899" />
            <circle cx="11.5" cy="23.5" r="2.3" fill="#F97316" />
            <circle cx="16.5" cy="23.5" r="2.3" fill="#F97316" />
            <circle cx="21.5" cy="23.5" r="2.3" fill="#8B5CF6" />
          </svg>
        );
      case "backpack":
        return (
          <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
            <path d="M13.5 10V8a4.5 4.5 0 0 1 9 0v2" stroke="#EC4899" strokeWidth="2.8" strokeLinecap="round" fill="none" />
            <rect x="7" y="10" width="22" height="21" rx="7" fill="#F43F5E" />
            <path d="M10 15c0-2.5 2-4.5 4.5-4.5h7c2.5 0 4.5 2 4.5 4.5v2H10v-2z" fill="#FDA4AF" opacity="0.55" />
            <rect x="11" y="19.5" width="14" height="9" rx="3" fill="#FBBF24" />
            <line x1="13.5" y1="22.5" x2="22.5" y2="22.5" stroke="#B45309" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      case "phone":
        return (
          <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
            <path d="M11.5 7.5c-1.4 0-2.8 1.2-3 2.8-0.4 4.2 1.6 9.8 5.5 13.7s9.5 5.9 13.7 5.5c1.6-0.2 2.8-1.6 2.8-3v-3.2c0-1.1-0.8-2-1.9-2.2l-3.8-0.6c-1-0.2-2 0.3-2.5 1.1l-1.1 1.7c-2.6-1.3-4.8-3.5-6.1-6.1l1.7-1.1c0.8-0.5 1.3-1.5 1.1-2.5l-0.6-3.8c-0.2-1.1-1.1-1.9-2.2-1.9h-3.6z" fill="#4F46E5" />
            <path d="M22 9a7 7 0 0 1 6 6" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M22 13a3.2 3.2 0 0 1 2.8 2.8" stroke="#34D399" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </svg>
        );
      case "gradcap":
        return (
          <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
            <path d="M10 18.5v6.5c0 2.2 3.6 4 8 4s8-1.8 8-4v-6.5l-8 4-8-4z" fill="#312E81" />
            <polygon points="18,8 32,15 18,22 4,15" fill="#4F46E5" />
            <path d="M29 16.5v7.5" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="29" cy="25.5" r="2.2" fill="#FBBF24" />
          </svg>
        );
      case "homework":
        return (
          <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
            <rect x="6" y="7" width="19" height="23" rx="3" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.6" />
            <line x1="10" y1="13" x2="21" y2="13" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="10" y1="18" x2="18" y2="18" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="10" y1="23" x2="16" y2="23" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M20 24.5l9.5-9.5 3 3-9.5 9.5-4.2 1.2 1.2-4.2z" fill="#F97316" />
            <path d="M27.8 16.7l3 3 1.4-1.4a1.5 1.5 0 0 0 0-2.1l-0.9-0.9a1.5 1.5 0 0 0-2.1 0l-1.4 1.4z" fill="#FB7185" />
          </svg>
        );
      case "trophy":
        return (
          <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
            <path d="M10 10H6.5a2.5 2.5 0 0 0-2.5 2.5c0 3.5 2.5 6 6 6.5" stroke="#F59E0B" strokeWidth="2.5" fill="none" />
            <path d="M26 10h3.5a2.5 2.5 0 0 1 2.5 2.5c0 3.5-2.5 6-6 6.5" stroke="#F59E0B" strokeWidth="2.5" fill="none" />
            <path d="M10 7h16v8a8 8 0 0 1-16 0V7z" fill="#FBBF24" />
            <rect x="15.5" y="22" width="5" height="5" fill="#D97706" />
            <rect x="11" y="26.5" width="14" height="3.5" rx="1.5" fill="#B45309" />
            <polygon points="18,10 19.3,12.7 22.2,13.1 20.1,15.1 20.6,18 18,16.6 15.4,18 15.9,15.1 13.8,13.1 16.7,12.7" fill="#FEF3C7" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
            <path d="M18 6a9.5 9.5 0 0 0-5.5 17.2c1 0.8 1.5 1.8 1.5 2.8v1h8v-1c0-1 0.5-2 1.5-2.8A9.5 9.5 0 0 0 18 6z" fill="#FBBF24" />
            <circle cx="15" cy="12.5" r="2.2" fill="#FEF9C3" opacity="0.8" />
            <rect x="14" y="27" width="8" height="2.2" rx="1" fill="#64748B" />
            <rect x="15.2" y="29.8" width="5.6" height="2" rx="1" fill="#475569" />
          </svg>
        );
    }
  }
);

FloatingGlyphIcon.displayName = "FloatingGlyphIcon";

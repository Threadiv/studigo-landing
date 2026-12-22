import React from "react";
import { CheckCircle2 } from "lucide-react";

interface PhoneToastProps {
  message: string;
}

export const PhoneToast: React.FC<PhoneToastProps> = React.memo(({ message }) => {
  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="absolute top-12 left-3 right-3 z-40 bg-slate-900 text-white text-[10px] font-medium px-3 py-2 rounded-lg shadow-lg flex items-center gap-2"
    >
      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
      <span>{message}</span>
    </div>
  );
});

PhoneToast.displayName = "PhoneToast";

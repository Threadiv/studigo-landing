import React from "react";
import { WhatsAppIcon } from "../icons/WhatsAppIcon";
import { Button } from "./button";

interface FloatingWhatsAppButtonProps {
  label: string;
  onClick: () => void;
}

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> =
  React.memo(({ label, onClick }) => (
    <Button
      type="button"
      variant="whatsappFab"
      size="icon"
      onClick={onClick}
      aria-label={label}
      style={{
        bottom: "max(1.25rem, env(safe-area-inset-bottom, 1.25rem))",
        right: "max(1rem, env(safe-area-inset-right, 1rem))",
      }}
      className="fixed z-40 size-12 rounded-full hover:-translate-y-0.5"
    >
      <WhatsAppIcon />
    </Button>
  ));

FloatingWhatsAppButton.displayName = "FloatingWhatsAppButton";

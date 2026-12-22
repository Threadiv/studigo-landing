import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { SITE_CONFIG } from "../config/site";
import { useCurrentLang } from "../hooks/useDocumentLang";
import { WhatsAppIcon } from "../icons/WhatsAppIcon";
import { buildDemoWhatsAppUrl } from "../lib/whatsapp";
import { Button } from "./button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./dialog";
import { Field, FieldGroup, FieldLabel } from "./field";
import { Input } from "./input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

interface WhatsAppModalProps {
  open: boolean;
  onClose: () => void;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({ open, onClose }) => {
  const { t } = useTranslation("common");
  const lang = useCurrentLang();
  const [institutionType, setInstitutionType] = useState("School");
  const [institutionName, setInstitutionName] = useState("");

  const waUrl = buildDemoWhatsAppUrl(lang, institutionType, institutionName);

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="sm:max-w-md rounded-2xl">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-lg bg-whatsapp/15 text-whatsapp flex items-center justify-center shrink-0">
              <WhatsAppIcon className="size-5" />
            </div>
            <div className="text-left">
              <DialogTitle className="text-base">
                {t("whatsappModal.title")}
              </DialogTitle>
              <DialogDescription className="text-xs">
                WhatsApp: {SITE_CONFIG.whatsappDisplay}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <FieldGroup className="pt-2">
          <Field>
            <FieldLabel htmlFor="wa-modal-type">
              {t("whatsappModal.instType")}
            </FieldLabel>
            <Select value={institutionType} onValueChange={setInstitutionType}>
              <SelectTrigger id="wa-modal-type" className="h-11">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="School">স্কুল (School)</SelectItem>
                  <SelectItem value="College">কলেজ (College)</SelectItem>
                  <SelectItem value="Kindergarten">কিন্ডারগার্টেন (Kindergarten)</SelectItem>
                  <SelectItem value="Madrasa">মাদ্রাসা (Madrasa)</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>

          <Field>
            <FieldLabel htmlFor="wa-modal-name">
              {t("whatsappModal.instName")}
            </FieldLabel>
            <Input
              id="wa-modal-name"
              type="text"
              value={institutionName}
              onChange={(e) => setInstitutionName(e.target.value)}
              placeholder={t("whatsappModal.instPlaceholder")}
            />
          </Field>

          <Button asChild variant="whatsapp" size="lg" className="w-full">
            <a href={waUrl} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon data-icon="inline-start" />
              {t("whatsappModal.cta")}
            </a>
          </Button>
        </FieldGroup>
      </DialogContent>
    </Dialog>
  );
};

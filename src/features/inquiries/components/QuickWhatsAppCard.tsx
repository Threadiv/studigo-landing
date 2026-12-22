import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useCurrentLang } from "../../../shared/hooks/useDocumentLang";
import { WhatsAppIcon } from "../../../shared/icons/WhatsAppIcon";
import { buildDemoWhatsAppUrl } from "../../../shared/lib/whatsapp";
import {
  Button,
  Input,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../shared/ui";

export const QuickWhatsAppCard: React.FC = () => {
  const { t } = useTranslation(["pages", "common"]);
  const lang = useCurrentLang();
  const [institutionType, setInstitutionType] = useState("School");
  const [institutionName, setInstitutionName] = useState("");

  const waUrl = buildDemoWhatsAppUrl(lang, institutionType, institutionName);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-lg font-bold text-foreground">
          {t("contactPage.waTitle", { ns: "pages" })}
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          {t("contactPage.waSub", { ns: "pages" })}
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Select value={institutionType} onValueChange={setInstitutionType}>
          <SelectTrigger
            aria-label={t("whatsappModal.instType", { ns: "common" })}
            className="h-11 bg-white/85"
          >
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
        <Input
          type="text"
          aria-label={t("whatsappModal.instName", { ns: "common" })}
          value={institutionName}
          onChange={(e) => setInstitutionName(e.target.value)}
          placeholder={t("whatsappModal.instPlaceholder", { ns: "common" })}
        />
      </div>
      <div>
        <Button asChild variant="whatsapp" size="lg" className="w-full sm:w-auto">
          <a href={waUrl} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon data-icon="inline-start" />
            {t("contactPage.waBtn", { ns: "pages" })}
          </a>
        </Button>
      </div>
    </div>
  );
};

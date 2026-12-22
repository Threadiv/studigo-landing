import React from "react";
import { CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useCurrentLang } from "../../../shared/hooks/useDocumentLang";
import { WhatsAppIcon } from "../../../shared/icons/WhatsAppIcon";
import { buildPilotConfirmWhatsAppUrl } from "../../../shared/lib/whatsapp";
import { Button } from "../../../shared/ui";
import { PilotInquiryPayload } from "../model/types";

interface PilotSuccessViewProps {
  refId: string;
  form: PilotInquiryPayload;
  onReset: () => void;
}

export const PilotSuccessView: React.FC<PilotSuccessViewProps> = ({
  refId,
  form,
  onReset,
}) => {
  const { t } = useTranslation("pilot");
  const lang = useCurrentLang();
  const waUrl = buildPilotConfirmWhatsAppUrl(lang, refId, form);

  return (
    <div className="text-center flex flex-col items-center gap-4 py-6">
      <div className="size-12 rounded-full bg-teacher-mint text-teacher flex items-center justify-center">
        <CheckCircle2 className="size-6" aria-hidden="true" />
      </div>
      <h2 className="text-2xl font-bold text-foreground">{t("success.title")}</h2>
      <p className="text-sm text-muted-foreground">
        {t("success.refLabel")}:{" "}
        <span className="font-bold text-brand tracking-wider">{refId}</span>
      </p>
      <p className="text-sm text-muted-foreground max-w-md">
        {t("success.desc")}
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 w-full sm:w-auto">
        <Button asChild variant="whatsapp" size="lg" className="w-full sm:w-auto">
          <a href={waUrl} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon data-icon="inline-start" />
            {t("success.waBtn")}
          </a>
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={onReset}
          className="w-full sm:w-auto"
        >
          {t("success.resetBtn")}
        </Button>
      </div>
    </div>
  );
};

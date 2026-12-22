import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  Button,
  Field,
  FieldGroup,
  FieldLabel,
  Input,
  Textarea,
} from "../../../shared/ui";
import { useInquirySubmit } from "../hooks/useInquiryForm";
import { submitContactInquiry } from "../services/inquiryService";

export const ContactInquiryForm: React.FC = () => {
  const { t } = useTranslation(["pages", "common"]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const { submitting, error, result, submit } = useInquirySubmit(
    submitContactInquiry,
    t("common.errorGeneric", { ns: "common" })
  );

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const res = await submit({ name, email, message });
    if (res.ok) {
      setName("");
      setEmail("");
      setMessage("");
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-bold text-foreground">
        {t("contactPage.inquiryTitle", { ns: "pages" })}
      </h2>
      {result?.ok ? (
        <div
          role="status"
          className="py-3 text-teacher text-sm font-medium flex items-center gap-2"
        >
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          <span>{t("contactPage.inquirySent", { ns: "pages" })}</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <FieldGroup className="gap-3.5">
            <Field>
              <FieldLabel htmlFor="contact-name" className="sr-only">
                Name
              </FieldLabel>
              <Input
                id="contact-name"
                required
                type="text"
                aria-label="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("contactPage.inquiryNamePlaceholder", {
                  ns: "pages",
                })}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="contact-email" className="sr-only">
                Email
              </FieldLabel>
              <Input
                id="contact-email"
                required
                type="email"
                aria-label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("contactPage.inquiryEmailPlaceholder", {
                  ns: "pages",
                })}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="contact-message" className="sr-only">
                Message
              </FieldLabel>
              <Textarea
                id="contact-message"
                required
                rows={3}
                aria-label="Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t("contactPage.inquiryMessagePlaceholder", {
                  ns: "pages",
                })}
              />
            </Field>
            {error && (
              <p role="alert" className="text-xs font-medium text-destructive">
                {error}
              </p>
            )}
            <div>
              <Button
                type="submit"
                size="lg"
                disabled={submitting}
                className="w-full sm:w-auto"
              >
                {submitting
                  ? t("common.sending", { ns: "common" })
                  : t("common.sendMessage", { ns: "common" })}
              </Button>
            </div>
          </FieldGroup>
        </form>
      )}
    </div>
  );
};

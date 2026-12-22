import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  Button,
  Field,
  FieldGroup,
  FieldLabel,
  Input,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../shared/ui";
import { useInquirySubmit } from "../hooks/useInquiryForm";
import { PilotInquiryPayload } from "../model/types";
import { submitPilotInquiry } from "../services/inquiryService";
import { PilotSuccessView } from "./PilotSuccessView";

interface PilotFormProps {
  initialInstitutionType?: string;
}

const DEFAULT_FORM: PilotInquiryPayload = {
  instName: "",
  instType: "School",
  area: "",
  students: "300 - 800",
  contactName: "",
  designation: "Principal / Headmaster",
  phone: "",
  email: "",
};

export const PilotForm: React.FC<PilotFormProps> = ({
  initialInstitutionType,
}) => {
  const { t } = useTranslation(["pilot", "common"]);
  const [form, setForm] = useState<PilotInquiryPayload>({
    ...DEFAULT_FORM,
    instType: initialInstitutionType || DEFAULT_FORM.instType,
  });

  useEffect(() => {
    if (initialInstitutionType) {
      setForm((prev) => ({ ...prev, instType: initialInstitutionType }));
    }
  }, [initialInstitutionType]);

  const { submitting, error, result, submit, reset } = useInquirySubmit(
    submitPilotInquiry,
    t("common.errorGeneric", { ns: "common" })
  );

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await submit(form);
  };

  if (result?.ok && result.refId) {
    return (
      <PilotSuccessView refId={result.refId} form={form} onReset={reset} />
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <FieldGroup className="gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="pilot-inst-name">
              {t("form.instName", { ns: "pilot" })}
            </FieldLabel>
            <Input
              id="pilot-inst-name"
              required
              type="text"
              value={form.instName}
              onChange={(e) => setForm({ ...form, instName: e.target.value })}
              placeholder={t("form.instPh", { ns: "pilot" })}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="pilot-inst-type">
              {t("form.instType", { ns: "pilot" })}
            </FieldLabel>
            <Select
              value={form.instType}
              onValueChange={(value) => setForm({ ...form, instType: value })}
            >
              <SelectTrigger id="pilot-inst-type">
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
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="pilot-area">
              {t("form.area", { ns: "pilot" })}
            </FieldLabel>
            <Input
              id="pilot-area"
              required
              type="text"
              value={form.area}
              onChange={(e) => setForm({ ...form, area: e.target.value })}
              placeholder={t("form.areaPh", { ns: "pilot" })}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="pilot-students">
              {t("form.students", { ns: "pilot" })}
            </FieldLabel>
            <Select
              value={form.students}
              onValueChange={(value) => setForm({ ...form, students: value })}
            >
              <SelectTrigger id="pilot-students">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="Under 300">৩০০ এর নিচে (Under 300)</SelectItem>
                  <SelectItem value="300 - 800">৩০০ – ৮০০</SelectItem>
                  <SelectItem value="800 - 1500">৮০০ – ১,৫০০</SelectItem>
                  <SelectItem value="1500+">১,৫০০+</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="pilot-contact-name">
              {t("form.contactName", { ns: "pilot" })}
            </FieldLabel>
            <Input
              id="pilot-contact-name"
              required
              type="text"
              value={form.contactName}
              onChange={(e) =>
                setForm({ ...form, contactName: e.target.value })
              }
              placeholder={t("form.contactPh", { ns: "pilot" })}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="pilot-designation">
              {t("form.designation", { ns: "pilot" })}
            </FieldLabel>
            <Select
              value={form.designation}
              onValueChange={(value) =>
                setForm({ ...form, designation: value })
              }
            >
              <SelectTrigger id="pilot-designation">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="Principal / Headmaster">প্রধান শিক্ষক / অধ্যক্ষ</SelectItem>
                  <SelectItem value="Director / Founder">ডিরেক্টর / প্রতিষ্ঠাতা</SelectItem>
                  <SelectItem value="Super / Muhtamim">সুপার / মুহতামিম (মাদ্রাসা)</SelectItem>
                  <SelectItem value="Admin / IT Officer">অ্যাডমিন / আইটি অফিসার</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="pilot-phone">
              {t("form.phone", { ns: "pilot" })}
            </FieldLabel>
            <Input
              id="pilot-phone"
              required
              type="tel"
              inputMode="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder={t("form.phonePh", { ns: "pilot" })}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="pilot-email">
              {t("form.email", { ns: "pilot" })}
            </FieldLabel>
            <Input
              id="pilot-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder={t("form.emailPh", { ns: "pilot" })}
            />
          </Field>
        </div>

        {error && (
          <p role="alert" className="text-xs font-medium text-destructive">
            {error}
          </p>
        )}

        <Button type="submit" size="lg" disabled={submitting} className="w-full">
          {submitting
            ? t("common.sending", { ns: "common" })
            : t("form.submit", { ns: "pilot" })}
          <ArrowRight data-icon="inline-end" aria-hidden="true" />
        </Button>
      </FieldGroup>
    </form>
  );
};

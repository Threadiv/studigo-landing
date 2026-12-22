import { SITE_CONFIG } from "../config/site";
import { Lang } from "../types/content";

export interface PilotWhatsAppPayload {
  instName: string;
  instType: string;
  area: string;
  students: string;
  contactName: string;
  designation: string;
  phone: string;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(
    message
  )}`;
}

export function buildDemoWhatsAppUrl(
  lang: Lang,
  institutionType: string,
  institutionName?: string
): string {
  const safeName =
    institutionName && institutionName.trim()
      ? institutionName.trim()
      : lang === "bn"
      ? "আমাদের প্রতিষ্ঠান"
      : "My Institution";

  const message =
    lang === "bn"
      ? `আসসালামু আলাইকুম স্টুডিগো টিম। আমি ৩০ দিনের ফ্রি পাইলট ও লাইভ ডেমো দেখতে চাই।\nপ্রতিষ্ঠানের ধরন: ${institutionType}\nপ্রতিষ্ঠানের নাম: ${safeName}`
      : `Assalamu Alaikum Studigo Team. I would like to book a 30-Day Free Pilot Live Demo.\nInstitution Type: ${institutionType}\nInstitution Name: ${safeName}`;

  return buildWhatsAppUrl(message);
}

export function buildPilotConfirmWhatsAppUrl(
  lang: Lang,
  refId: string,
  form: PilotWhatsAppPayload
): string {
  const message =
    lang === "bn"
      ? `আসসালামু আলাইকুম স্টুডিগো। ৩০ দিনের ফ্রি পাইলট নিবন্ধন কনফার্ম করছি।\nরেফারেন্স আইডি: ${refId}\nপ্রতিষ্ঠান: ${form.instName} (${form.instType})\nএলাকা: ${form.area}\nশিক্ষার্থী: ${form.students}\nযোগাযোগ: ${form.contactName} (${form.designation})\nমোবাইল: ${form.phone}`
      : `Assalamu Alaikum Studigo. Confirming 30-Day Free Pilot Registration.\nRef ID: ${refId}\nInstitution: ${form.instName} (${form.instType})\nArea: ${form.area}\nStudents: ${form.students}\nContact: ${form.contactName} (${form.designation})\nPhone: ${form.phone}`;

  return buildWhatsAppUrl(message);
}

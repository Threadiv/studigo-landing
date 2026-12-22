export interface PolicySectionItem {
  id: string;
  tocLabel: string;
  heading: string;
  paragraphs?: string[];
  bullets?: Array<{ lead: string; text: string }>;
}

export const PRIVACY_META =
  "Effective Date: December 2026 | Applies to Studigo Admin Portal, Studigo Teacher App, Studigo Student & Guardian App, and studigo.live";

export const PRIVACY_SECTIONS: PolicySectionItem[] = [
  {
    id: "pp-1",
    tocLabel: "1. Overview & Scope",
    heading: "1. Overview & Scope",
    paragraphs: [
      'Studigo Technologies ("Studigo", "we", "our", or "us") provides an institutional school management platform designed for primary, junior secondary, and secondary educational institutions. This Privacy Policy explains how we collect, process, store, and protect personal and academic data across our web portal (Studigo Admin), mobile applications (Studigo Teacher and Studigo Student & Guardian), and public website (studigo.live).',
      'Studigo acts as a data processor on behalf of each subscribing educational institution ("School" or "Institution"), which serves as the data controller for student, guardian, and staff records.',
    ],
  },
  {
    id: "pp-2",
    tocLabel: "2. Information We Collect",
    heading: "2. Information We Collect",
    paragraphs: [
      "Depending on your role within an institution, Studigo processes the following categories of information solely for educational and administrative operations:",
    ],
    bullets: [
      {
        lead: "Student Information:",
        text: "Full name, admission number, class, section, shift, roll number, daily and period attendance registers, homework submissions, syllabus progress, exam seat allocations, marksheets, GPA records, and leave applications.",
      },
      {
        lead: "Guardian Information:",
        text: "Guardian name, verified contact details, ward relationships, emergency contact numbers, fee payment ledgers, receipts, and leave consent records.",
      },
      {
        lead: "Teacher & Staff Information:",
        text: "Institution-scoped employee identifiers, individual institutional email addresses, department and designation records, teaching schedules, invigilation duties, and staff leave records.",
      },
      {
        lead: "Website Inquiries:",
        text: "Name, email address, and message submitted voluntarily through our demo request form.",
      },
    ],
  },
  {
    id: "pp-3",
    tocLabel: "3. Multi-Tenant Isolation",
    heading: "3. Multi-Tenant Institution Isolation",
    paragraphs: [
      "Every student, guardian, teacher, and administrator account belongs strictly to a single institution context. Studigo enforces logical multi-tenant isolation so that one school can never view, query, or access another school's records. We never sell, rent, or trade student, guardian, or faculty data to third parties or advertisers.",
    ],
  },
  {
    id: "pp-4",
    tocLabel: "4. Authentication & Zero-SMS",
    heading: "4. Authentication & Zero-SMS Security Standards",
    paragraphs: [
      "Studigo is architected with strict identity governance to minimize account takeover and credential interception risks:",
    ],
    bullets: [
      {
        lead: "Passkey (WebAuthn / FIDO2) MFA:",
        text: "Administrators use hardware-backed passkey authentication with single-use emergency recovery codes.",
      },
      {
        lead: "Physical Credential Slips & Mandatory Password Reset:",
        text: "Initial student and guardian credentials are provisioned through access-controlled printable slips and require immediate password replacement upon first login.",
      },
      {
        lead: "Strict Non-SMS Policy:",
        text: "Studigo does not transmit login OTPs, passwords, or account recovery codes over SMS.",
      },
      {
        lead: "Role-Based Access Control (RBAC):",
        text: "Fine-grained permissions and separation of duties ensure users only access data required for their authorized school role.",
      },
    ],
  },
  {
    id: "pp-5",
    tocLabel: "5. Mobile App Permissions",
    heading: "5. Mobile App Permissions",
    paragraphs: [
      "Our Android and iOS mobile applications (Studigo Teacher and Studigo Student & Guardian) request only the permissions needed for core school workflows:",
    ],
    bullets: [
      {
        lead: "Photos & Media:",
        text: "Used when students, guardians, or teachers intentionally attach homework images, study materials, or notice attachments.",
      },
      {
        lead: "Document Picker:",
        text: "Used to upload or download academic documents, PDFs, syllabi, and official notices.",
      },
      {
        lead: "Audio:",
        text: "Used only when a user actively interacts with audio-enabled classroom or messaging features.",
      },
      {
        lead: "Push Notifications (FCM):",
        text: "Used to deliver institutional notices, attendance alerts, homework reminders, and fee deadline updates.",
      },
    ],
  },
  {
    id: "pp-6",
    tocLabel: "6. Children's Privacy",
    heading: "6. Children's Privacy & Guardian Consent",
    paragraphs: [
      "Student accounts are provisioned exclusively by authorized school administrators — students cannot self-register without institutional enrollment. For primary pupils (Classes 1–5), sensitive requests such as leave applications must originate directly from an approved guardian. For secondary students (Classes 6–10), leave requests require explicit guardian verification before school review.",
    ],
  },
  {
    id: "pp-7",
    tocLabel: "7. Data Retention",
    heading: "7. Data Retention & Immutability",
    paragraphs: [
      "Academic session records (enrollments, attendance registers, published marksheets, and progression history) are anchored to immutable academic session IDs to preserve institutional audit integrity and support education board compliance. Upon written request from an authorized institution administrator, account access can be suspended immediately and non-mandatory personal data can be exported or deleted in accordance with applicable law.",
    ],
  },
  {
    id: "pp-8",
    tocLabel: "8. Your Rights & Updates",
    heading: "8. Your Rights & Updates",
    paragraphs: [
      "Guardians, students, and staff members may request access to, correction of, or review of their personal records through their school's designated Registrar or Principal, or by contacting Studigo directly. We may update this Privacy Policy periodically to reflect platform improvements or regulatory changes; the effective date at the top of this page indicates the latest revision.",
    ],
  },
];

export const PRIVACY_CONTACT_TOC = {
  id: "pp-contact",
  tocLabel: "Privacy Contact",
};

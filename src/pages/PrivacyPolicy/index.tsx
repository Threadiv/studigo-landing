import { lazy, useEffect } from "react";
import {
  PolicySection,
  BackLink,
  PolicyTitle,
  PolicyMeta,
  PolicyBlock,
  SectionHeading,
  BodyText,
  PolicyList,
  ContactBox,
} from "./styles";

const Container = lazy(() => import("../../common/Container"));
const ScrollToTop = lazy(() => import("../../common/ScrollToTop"));

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Container>
      <ScrollToTop />
      <PolicySection>
        <BackLink to="/">← Back to Studigo Home</BackLink>
        <PolicyTitle>Privacy Policy</PolicyTitle>
        <PolicyMeta>
          Effective Date: December 2026 &nbsp;|&nbsp; Applies to Studigo Admin
          Portal, Studigo Teacher App, Studigo Student &amp; Guardian App, and
          studigo.live
        </PolicyMeta>

        <PolicyBlock>
          <SectionHeading>1. Overview &amp; Scope</SectionHeading>
          <BodyText>
            Studigo Technologies ("Studigo", "we", "our", or "us") provides an
            institutional school management platform designed for primary,
            junior secondary, and secondary educational institutions. This
            Privacy Policy explains how we collect, process, store, and protect
            personal and academic data across our web portal (Studigo Admin),
            mobile applications (Studigo Teacher and Studigo Student &amp;
            Guardian), and public website (studigo.live).
          </BodyText>
          <BodyText>
            Studigo acts as a data processor on behalf of each subscribing
            educational institution ("School" or "Institution"), which serves as
            the data controller for student, guardian, and staff records.
          </BodyText>
        </PolicyBlock>

        <PolicyBlock>
          <SectionHeading>2. Information We Collect</SectionHeading>
          <BodyText>
            Depending on your role within an institution, Studigo processes the
            following categories of information solely for educational and
            administrative operations:
          </BodyText>
          <PolicyList>
            <li>
              <strong>Student Information:</strong> Full name, admission number,
              class, section, shift, roll number, daily and period attendance
              registers, homework submissions, syllabus progress, exam seat
              allocations, marksheets, GPA records, and leave applications.
            </li>
            <li>
              <strong>Guardian Information:</strong> Guardian name, verified
              contact details, ward relationships, emergency contact numbers,
              fee payment ledgers, receipts, and leave consent records.
            </li>
            <li>
              <strong>Teacher &amp; Staff Information:</strong> Institution-scoped
              employee identifiers, individual institutional email addresses,
              department and designation records, teaching schedules, invigilation
              duties, and staff leave records.
            </li>
            <li>
              <strong>Website Inquiries:</strong> Name, email address, and
              message submitted voluntarily through our demo request form.
            </li>
          </PolicyList>
        </PolicyBlock>

        <PolicyBlock>
          <SectionHeading>3. Multi-Tenant Institution Isolation</SectionHeading>
          <BodyText>
            Every student, guardian, teacher, and administrator account belongs
            strictly to a single institution context. Studigo enforces logical
            multi-tenant isolation so that one school can never view, query, or
            access another school's records. We never sell, rent, or trade
            student, guardian, or faculty data to third parties or advertisers.
          </BodyText>
        </PolicyBlock>

        <PolicyBlock>
          <SectionHeading>
            4. Authentication &amp; Zero-SMS Security Standards
          </SectionHeading>
          <BodyText>
            Studigo is architected with strict identity governance to minimize
            account takeover and credential interception risks:
          </BodyText>
          <PolicyList>
            <li>
              <strong>Passkey (WebAuthn / FIDO2) MFA:</strong> Administrators
              use hardware-backed passkey authentication with single-use
              emergency recovery codes.
            </li>
            <li>
              <strong>Physical Credential Slips &amp; Mandatory Password
              Reset:</strong> Initial student and guardian credentials are
              provisioned through access-controlled printable slips and require
              immediate password replacement upon first login.
            </li>
            <li>
              <strong>Strict Non-SMS Policy:</strong> Studigo does not transmit
              login OTPs, passwords, or account recovery codes over SMS.
            </li>
            <li>
              <strong>Role-Based Access Control (RBAC):</strong> Fine-grained
              permissions and separation of duties ensure users only access data
              required for their authorized school role.
            </li>
          </PolicyList>
        </PolicyBlock>

        <PolicyBlock>
          <SectionHeading>5. Mobile App Permissions</SectionHeading>
          <BodyText>
            Our Android and iOS mobile applications (Studigo Teacher and Studigo
            Student &amp; Guardian) request only the permissions needed for
            core school workflows:
          </BodyText>
          <PolicyList>
            <li>
              <strong>Photos &amp; Media:</strong> Used when students,
              guardians, or teachers intentionally attach homework images,
              study materials, or notice attachments.
            </li>
            <li>
              <strong>Document Picker:</strong> Used to upload or download
              academic documents, PDFs, syllabi, and official notices.
            </li>
            <li>
              <strong>Audio:</strong> Used only when a user actively interacts
              with audio-enabled classroom or messaging features.
            </li>
            <li>
              <strong>Push Notifications (FCM):</strong> Used to deliver
              institutional notices, attendance alerts, homework reminders, and
              fee deadline updates.
            </li>
          </PolicyList>
        </PolicyBlock>

        <PolicyBlock>
          <SectionHeading>
            6. Children&apos;s Privacy &amp; Guardian Consent
          </SectionHeading>
          <BodyText>
            Student accounts are provisioned exclusively by authorized school
            administrators — students cannot self-register without institutional
            enrollment. For primary pupils (Classes 1–5), sensitive requests
            such as leave applications must originate directly from an approved
            guardian. For secondary students (Classes 6–10), leave requests
            require explicit guardian verification before school review.
          </BodyText>
        </PolicyBlock>

        <PolicyBlock>
          <SectionHeading>7. Data Retention &amp; Immutability</SectionHeading>
          <BodyText>
            Academic session records (enrollments, attendance registers,
            published marksheets, and progression history) are anchored to
            immutable academic session IDs to preserve institutional audit
            integrity and support education board compliance. Upon written
            request from an authorized institution administrator, account access
            can be suspended immediately and non-mandatory personal data can be
            exported or deleted in accordance with applicable law.
          </BodyText>
        </PolicyBlock>

        <PolicyBlock>
          <SectionHeading>8. Your Rights &amp; Updates</SectionHeading>
          <BodyText>
            Guardians, students, and staff members may request access to,
            correction of, or review of their personal records through their
            school&apos;s designated Registrar or Principal, or by contacting
            Studigo directly. We may update this Privacy Policy periodically to
            reflect platform improvements or regulatory changes; the effective
            date at the top of this page indicates the latest revision.
          </BodyText>
        </PolicyBlock>

        <ContactBox>
          <SectionHeading style={{ marginBottom: "0.5rem" }}>
            Privacy Contact
          </SectionHeading>
          <BodyText style={{ marginBottom: "0.25rem" }}>
            For privacy questions, data governance inquiries, or institutional
            compliance requests, contact our privacy team:
          </BodyText>
          <BodyText style={{ marginBottom: 0 }}>
            <strong>Email:</strong>{" "}
            <a href="mailto:privacy@studigo.live">privacy@studigo.live</a>{" "}
            &nbsp;|&nbsp; <strong>General Support:</strong>{" "}
            <a href="mailto:hello@studigo.live">hello@studigo.live</a>{" "}
            &nbsp;|&nbsp; <strong>Location:</strong> Dhaka, Bangladesh
          </BodyText>
        </ContactBox>
      </PolicySection>
    </Container>
  );
};

export default PrivacyPolicy;

export interface PilotInquiryPayload {
  instName: string;
  instType: string;
  area: string;
  students: string;
  contactName: string;
  designation: string;
  phone: string;
  email: string;
}

export interface ContactInquiryPayload {
  name: string;
  email: string;
  message: string;
}

export interface InquiryResult {
  ok: boolean;
  refId?: string;
  mode: "api" | "stub";
  error?: string;
}

export interface InquiryAdapter {
  submitPilot(payload: PilotInquiryPayload): Promise<InquiryResult>;
  submitContact(payload: ContactInquiryPayload): Promise<InquiryResult>;
}

import {
  ContactInquiryPayload,
  InquiryAdapter,
  InquiryResult,
  PilotInquiryPayload,
} from "../model/types";

export function generatePilotRefId(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `STG-PILOT-${rand}`;
}

export const stubInquiryAdapter: InquiryAdapter = {
  async submitPilot(_payload: PilotInquiryPayload): Promise<InquiryResult> {
    return {
      ok: true,
      refId: generatePilotRefId(),
      mode: "stub",
    };
  },
  async submitContact(_payload: ContactInquiryPayload): Promise<InquiryResult> {
    return {
      ok: true,
      mode: "stub",
    };
  },
};

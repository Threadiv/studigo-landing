import {
  ContactInquiryPayload,
  InquiryAdapter,
  InquiryResult,
  PilotInquiryPayload,
} from "../model/types";
import { createApiInquiryAdapter } from "./apiInquiryAdapter";
import { stubInquiryAdapter } from "./stubInquiryAdapter";

export function resolveInquiryAdapter(
  endpoint = process.env.REACT_APP_CONTACT_ENDPOINT || ""
): InquiryAdapter {
  const trimmed = endpoint.trim();
  return trimmed ? createApiInquiryAdapter(trimmed) : stubInquiryAdapter;
}

export function submitPilotInquiry(
  payload: PilotInquiryPayload,
  endpoint?: string
): Promise<InquiryResult> {
  return resolveInquiryAdapter(endpoint).submitPilot(payload);
}

export function submitContactInquiry(
  payload: ContactInquiryPayload,
  endpoint?: string
): Promise<InquiryResult> {
  return resolveInquiryAdapter(endpoint).submitContact(payload);
}

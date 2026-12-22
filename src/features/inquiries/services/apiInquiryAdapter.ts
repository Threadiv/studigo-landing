import {
  ContactInquiryPayload,
  InquiryAdapter,
  InquiryResult,
  PilotInquiryPayload,
} from "../model/types";
import { generatePilotRefId } from "./stubInquiryAdapter";

export function createApiInquiryAdapter(endpoint: string): InquiryAdapter {
  const postJson = async (
    body: Record<string, unknown>,
    isPilot: boolean
  ): Promise<InquiryResult> => {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...body,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        return {
          ok: false,
          mode: "api",
          error: `Request failed (${response.status})`,
        };
      }

      if (!isPilot) {
        return { ok: true, mode: "api" };
      }

      let serverRef: string | undefined;
      try {
        const data = (await response.json()) as { refId?: string };
        serverRef = typeof data.refId === "string" ? data.refId : undefined;
      } catch {
        serverRef = undefined;
      }

      return {
        ok: true,
        refId: serverRef || generatePilotRefId(),
        mode: "api",
      };
    } catch {
      return {
        ok: false,
        mode: "api",
        error: "Network error",
      };
    }
  };

  return {
    submitPilot(payload: PilotInquiryPayload): Promise<InquiryResult> {
      return postJson({ type: "pilot", ...payload }, true);
    },
    submitContact(payload: ContactInquiryPayload): Promise<InquiryResult> {
      return postJson({ type: "contact", ...payload }, false);
    },
  };
}

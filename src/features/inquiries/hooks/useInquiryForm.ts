import { useState } from "react";
import { InquiryResult } from "../model/types";

export function useInquirySubmit<T>(
  submitter: (payload: T) => Promise<InquiryResult>,
  fallbackError: string
) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<InquiryResult | null>(null);

  const submit = async (payload: T): Promise<InquiryResult> => {
    setSubmitting(true);
    setError("");
    const res = await submitter(payload);
    setSubmitting(false);
    if (!res.ok) {
      setError(fallbackError);
    } else {
      setResult(res);
    }
    return res;
  };

  const reset = () => {
    setError("");
    setResult(null);
  };

  return { submitting, error, result, submit, reset };
}

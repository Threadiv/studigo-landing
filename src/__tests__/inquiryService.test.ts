import {
  submitContactInquiry,
  submitPilotInquiry,
} from "../features/inquiries/services/inquiryService";

const PILOT_PAYLOAD = {
  instName: "Mirpur Model High School",
  instType: "School",
  area: "Mirpur-10, Dhaka",
  students: "300 - 800",
  contactName: "Md. Karim",
  designation: "Principal / Headmaster",
  phone: "01711111111",
  email: "school@example.com",
};

describe("inquiryService adapter strategy", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("uses stub adapter when endpoint is empty and generates STG-PILOT ref ID", async () => {
    const pilotRes = await submitPilotInquiry(PILOT_PAYLOAD, "");
    expect(pilotRes.ok).toBe(true);
    expect(pilotRes.mode).toBe("stub");
    expect(pilotRes.refId).toMatch(/^STG-PILOT-\d{4}$/);

    const contactRes = await submitContactInquiry(
      { name: "Karim", email: "a@b.com", message: "Hi" },
      ""
    );
    expect(contactRes.ok).toBe(true);
    expect(contactRes.mode).toBe("stub");
  });

  it("posts JSON payload via API adapter when endpoint is configured", async () => {
    const fetchSpy = jest.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({ refId: "STG-PILOT-9001" }),
    } as Response);

    const res = await submitPilotInquiry(
      PILOT_PAYLOAD,
      "https://api.example.com/inquiries"
    );

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, options] = fetchSpy.mock.calls[0];
    expect(url).toBe("https://api.example.com/inquiries");
    expect(options?.method).toBe("POST");
    expect(JSON.parse(String(options?.body)).type).toBe("pilot");
    expect(res).toEqual({
      ok: true,
      mode: "api",
      refId: "STG-PILOT-9001",
    });
  });

  it("returns structured error on non-2xx API responses or network failure", async () => {
    jest.spyOn(global, "fetch").mockResolvedValueOnce({
      ok: false,
      status: 500,
    } as Response);

    const failRes = await submitContactInquiry(
      { name: "Karim", email: "a@b.com", message: "Hi" },
      "https://api.example.com/inquiries"
    );
    expect(failRes.ok).toBe(false);
    expect(failRes.mode).toBe("api");

    jest
      .spyOn(global, "fetch")
      .mockRejectedValueOnce(new Error("Offline"));

    const netRes = await submitContactInquiry(
      { name: "Karim", email: "a@b.com", message: "Hi" },
      "https://api.example.com/inquiries"
    );
    expect(netRes.ok).toBe(false);
    expect(netRes.error).toBe("Network error");
  });
});

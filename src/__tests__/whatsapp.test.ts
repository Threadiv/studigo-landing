import {
  buildDemoWhatsAppUrl,
  buildPilotConfirmWhatsAppUrl,
  buildWhatsAppUrl,
} from "../shared/lib/whatsapp";

describe("whatsapp URL helpers", () => {
  it("encodes arbitrary messages targeting the official Studigo number", () => {
    const url = buildWhatsAppUrl("Hello Studigo & Team");
    expect(url).toBe(
      "https://wa.me/8801570283915?text=Hello%20Studigo%20%26%20Team"
    );
  });

  it("builds bilingual demo links with default fallback institution names", () => {
    const bnUrl = decodeURIComponent(buildDemoWhatsAppUrl("bn", "Madrasa"));
    expect(bnUrl).toContain("Madrasa");
    expect(bnUrl).toContain("আমাদের প্রতিষ্ঠান");

    const enUrl = decodeURIComponent(
      buildDemoWhatsAppUrl("en", "School", "Mirpur Model")
    );
    expect(enUrl).toContain("Mirpur Model");
    expect(enUrl).toContain("30-Day Free Pilot Live Demo");
  });

  it("embeds pilot reference ID and contact fields in confirmation URL", () => {
    const url = decodeURIComponent(
      buildPilotConfirmWhatsAppUrl("en", "STG-PILOT-4321", {
        instName: "Green Valley School",
        instType: "School",
        area: "Dhanmondi",
        students: "300 - 800",
        contactName: "Karim",
        designation: "Principal",
        phone: "01711000000",
      })
    );
    expect(url).toContain("STG-PILOT-4321");
    expect(url).toContain("Green Valley School");
    expect(url).toContain("01711000000");
  });
});

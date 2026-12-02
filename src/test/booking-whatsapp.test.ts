import { describe, expect, it } from "vitest";
import { GROUP_INFO, PACKAGES, buildWhatsAppBookingUrl } from "@/lib/mariachi-data";

describe("Mariachi booking helpers", () => {
  it("keeps the featured city serenade package price at $300.000 COP", () => {
    const classic = PACKAGES.find((pkg) => pkg.id === "Serenata en Manizales");
    expect(classic?.priceLabel).toBe("$300.000 COP");
  });

  it("builds a WhatsApp booking URL containing customer details and selected songs", () => {
    const url = buildWhatsAppBookingUrl({
      name: "Carolina Gómez",
      service: "Serenata en Manizales",
      occasion: "Día de la Madre",
      date: "2026-05-10",
      time: "20:00",
      location: "Palermo",
      songs: "Regalo de un hijo, Amor eterno",
      message: "Sorpresa para mamá",
    });

    expect(url.startsWith(`https://wa.me/${GROUP_INFO.whatsappDigits}?text=`)).toBe(true);
    const decoded = decodeURIComponent(url.split("text=")[1] ?? "");
    expect(decoded).toContain("Carolina Gómez");
    expect(decoded).toContain("Serenata en Manizales");
    expect(decoded).toContain("Día de la Madre");
    expect(decoded).toContain("Regalo de un hijo, Amor eterno");
    expect(decoded).toContain("2026-05-10");
  });
});
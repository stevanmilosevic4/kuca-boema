import { describe, expect, it } from "vitest";
import { addDays, fromMinutes, isoWeekday, nowTimeInZone, todayInZone, toMinutes } from "../src/shared/time";

describe("vreme u Beogradu", () => {
  it("datum prelazi ponoć po beogradskom, ne po UTC vremenu", () => {
    // 23:30 UTC 31.12. = 00:30 1.1. u Beogradu (zima, UTC+1)
    const t = new Date("2026-12-31T23:30:00Z");
    expect(todayInZone("Europe/Belgrade", t)).toBe("2027-01-01");
    expect(nowTimeInZone("Europe/Belgrade", t)).toBe("00:30");
  });
  it("letnje računanje vremena (UTC+2)", () => {
    expect(nowTimeInZone("Europe/Belgrade", new Date("2026-07-01T20:00:00Z"))).toBe("22:00");
  });
  it("dan u nedelji", () => {
    expect(isoWeekday("2026-12-21")).toBe(1); // ponedeljak
    expect(isoWeekday("2026-12-27")).toBe(7); // nedelja
  });
  it("dodavanje dana preko kraja meseca i godine", () => {
    expect(addDays("2026-12-30", 3)).toBe("2027-01-02");
    expect(addDays("2027-02-28", 1)).toBe("2027-03-01");
  });
  it("minuti", () => {
    expect(toMinutes("19:30")).toBe(1170);
    expect(fromMinutes(1170)).toBe("19:30");
  });
});

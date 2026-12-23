import { describe, expect, it } from "vitest";
import { academyCalendar, madRidesCalendar, upcomingActivities, activityEnquiryLink } from "@/lib/activitiesCalendar";

describe("2026–2027 activity calendars", () => {
  it("preserves all eight PDF date ranges", () => {
    expect(academyCalendar.map(e => [e.start_date, e.end_date])).toEqual([
      ["2026-12-26", "2026-12-27"], ["2027-01-30", "2027-01-31"], ["2027-02-27", "2027-02-28"],
      ["2027-03-06", "2027-03-07"], ["2027-03-20", "2027-03-21"], ["2027-03-26", "2027-03-28"],
      ["2027-04-17", "2027-04-18"], ["2027-05-15", "2027-05-16"],
    ]);
  });
  it("keeps poster dates separate from the PDF dates", () => {
    expect(madRidesCalendar.map(e => e.start_date)).toEqual(["2026-12-26", "2027-01-30", "2027-02-27", "2027-03-27", "2027-04-17", "2027-05-14"]);
    expect(madRidesCalendar[4].location).toContain("Buddh");
    expect(academyCalendar[6].location).toContain("CoASTT");
    expect(madRidesCalendar.every(e => e.status === "Tentative")).toBe(true);
  });
  it("preserves PDF venue uncertainty rather than promising confirmed venues", () => {
    expect(academyCalendar.map(e => e.status)).toEqual(["Confirmed", "Blocked", "Confirmed", "Yet to confirm", "Yet to confirm", "Tentative", "Blocked", "Tentative"]);
    expect(academyCalendar[3].location).toBe("To be confirmed");
  });
  it("sorts upcoming activities and includes an event still running", () => {
    expect(upcomingActivities([...madRidesCalendar].reverse(), "2027-03-28").map(e => e.start_date)).toEqual(["2027-03-27", "2027-04-17", "2027-05-14"]);
  });
  it("sends calendar enquiries to contact instead of using fake booking IDs", () => {
    const link = activityEnquiryLink(madRidesCalendar[0]);
    expect(link).toMatch(/^\/contact\?event=/);
    expect(decodeURIComponent(link)).toContain("26 – 27 Dec 2026");
  });
});
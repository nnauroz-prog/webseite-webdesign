import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { hamburgHolidays, nextWorkdays } from "@/lib/calendar-availability";

/** Tage ab Montag, 21. Dezember 2026, 8 Uhr in Hamburg (Heiligabend ist ein Donnerstag). */
const tage = nextWorkdays(14, new Date("2026-12-21T07:00:00Z"));
const tag = (iso: string) => tage.find((d) => d.iso === iso);

describe("Terminkalender zwischen den Jahren (nextWorkdays)", () => {
  it("sperrt Heiligabend und Silvester und nennt den Grund", () => {
    assert.equal(tag("2026-12-24")?.isBlocked, true);
    assert.equal(tag("2026-12-24")?.blockedReason, "Heiligabend");
    assert.equal(tag("2026-12-31")?.isBlocked, true);
    assert.equal(tag("2026-12-31")?.blockedReason, "Silvester");
  });

  it("gilt jedes Jahr, nicht nur 2026", () => {
    const spaeter = nextWorkdays(14, new Date("2029-12-20T07:00:00Z"));
    const grund = (iso: string) =>
      spaeter.find((d) => d.iso === iso)?.blockedReason;
    assert.equal(grund("2029-12-24"), "Heiligabend");
    assert.equal(grund("2029-12-31"), "Silvester");
  });

  it("lässt den 23. und den 28. bis 30. Dezember frei", () => {
    for (const iso of ["2026-12-23", "2026-12-28", "2026-12-29", "2026-12-30"])
      assert.equal(tag(iso)?.isBlocked, false, iso);
  });

  it("behält die gesetzlichen Feiertage", () => {
    assert.equal(tag("2026-12-25")?.blockedReason, "1. Weihnachtstag");
    assert.equal(tag("2027-01-01")?.blockedReason, "Neujahr");
  });

  it("zeigt keine Wochenenden", () => {
    for (const iso of ["2026-12-26", "2026-12-27", "2027-01-02", "2027-01-03"])
      assert.equal(tag(iso), undefined, iso);
  });

  it("zählt beide Tage nicht zu den gesetzlichen Feiertagen", () => {
    const feiertage = hamburgHolidays(2026);
    assert.equal(feiertage.has("2026-12-24"), false);
    assert.equal(feiertage.has("2026-12-31"), false);
  });
});

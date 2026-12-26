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

/**
 * Die Kachel muss in jeder Geräte-Zeitzone denselben Hamburger Tag
 * zeigen. Gefunden hat den Fehler der Inhaber beim Testen: Auf einer Uhr
 * östlich von Hamburg stand „Mi 24. Dez“ statt „Do 24. Dez“, der 1.
 * Januar hieß „Do 01. Dez“, Sonntage waren buchbar und Freitage fehlten.
 * Ursache war eine doppelte Umrechnung in nextWorkdays.
 */
describe("Terminkalender in jeder Zeitzone", () => {
  const ZEITZONEN = [
    "Europe/Berlin",
    "UTC",
    "America/New_York",
    "Asia/Tokyo",
    "Pacific/Auckland",
    "America/Anchorage",
  ];
  /** Wochentag oder Monat eines ISO-Datums, in Hamburger Zeit gerechnet. */
  const echt = (iso: string, teil: "weekday" | "month") =>
    new Intl.DateTimeFormat("de-DE", {
      timeZone: "Europe/Berlin",
      [teil]: "short",
    })
      .format(new Date(`${iso}T12:00:00+01:00`))
      .replace(".", "");

  for (const zeitzone of ZEITZONEN) {
    it(`stimmt mit der Geräteuhr auf ${zeitzone}`, () => {
      const alt = process.env.TZ;
      process.env.TZ = zeitzone;
      try {
        const tage = nextWorkdays(14, new Date("2026-12-24T09:00:00Z"));
        assert.equal(tage.length, 14);
        for (const t of tage) {
          const erwartetWochentag = echt(t.iso, "weekday");
          const erwartetMonat = echt(t.iso, "month");
          assert.equal(
            t.weekday.replace(".", ""),
            erwartetWochentag,
            `${zeitzone}: ${t.iso} steht als „${t.weekday}“ auf der Kachel`,
          );
          assert.equal(
            t.month.replace(".", ""),
            erwartetMonat,
            `${zeitzone}: ${t.iso} steht als „${t.month}“ auf der Kachel`,
          );
          assert.equal(
            Number(t.day),
            Number(t.iso.slice(8)),
            `${zeitzone}: Tageszahl passt nicht zu ${t.iso}`,
          );
          const wochentag = new Date(`${t.iso}T12:00:00Z`).getUTCDay();
          assert.ok(
            wochentag !== 0 && wochentag !== 6,
            `${zeitzone}: ${t.iso} ist ein Wochenende`,
          );
        }
        // Der erste Tag ist heute in Hamburg, nicht gestern oder morgen.
        assert.equal(tage[0].iso, "2026-12-24", String(zeitzone));
      } finally {
        if (alt === undefined) delete process.env.TZ;
        else process.env.TZ = alt;
      }
    });
  }
});

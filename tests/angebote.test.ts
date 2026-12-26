import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { Angebot, AngebotPosition } from "@/lib/admin/angebote";

import {
  ANGEBOT_GRENZEN,
  ANGEBOT_PUBLIC_COLUMNS,
  angebotAusAnfrage,
  angebotAusZeile,
  angebotEventText,
  angebotHinweis,
  angebotRohAusFormData,
  angeboteNachAnfrage,
  angebotUrl,
  base64Url,
  berechneSummen,
  bestaetigungFehlt,
  nochNichtVerschickt,
  centAusPreistext,
  centZuEingabe,
  darfWechseln,
  editorPfad,
  erzeugeToken,
  formatDatumLang,
  formatEuro,
  formatZeitpunkt,
  hinweisKontext,
  honeypotLeer,
  inhaberBenachrichtigung,
  kundenBestaetigung,
  istAbgelaufen,
  istBearbeitbar,
  kannAnnehmen,
  kundenAnsicht,
  kundenMail,
  kundenMailHref,
  leerePosition,
  neuePositionId,
  oeffentlicheSicht,
  paketAusAnfrage,
  paketAusPositionen,
  paketPositionen,
  paketSlugAus,
  paketWechseln,
  parseAblehnGrund,
  parseAngebotInhalt,
  parseAnnahmeName,
  parseDatum,
  parseEuroEingabe,
  parseToken,
  parseUstSatz,
  parseZeitstempel,
  preisSatz,
  sendeProbleme,
  standardHinweise,
  statusZeile,
  syncHinweise,
  teilenDaten,
  ustHinweis,
  ustKurz,
  ustSatzAusUmgebung,
} from "@/lib/admin/angebote";
import { eventText } from "@/lib/admin/timeline";
import { PAKETE } from "@/lib/pakete-data";
import { PACKAGE_LABELS } from "@/lib/validations/inquiries";

import { makeLead } from "@/tests/helpers";

// So, 1.11.2026, 11:00 in Hamburg
const NOW = new Date("2026-11-01T10:00:00Z");

const lead = makeLead({
  reply_to: "jana.petersen@example.de",
  fields: [
    ["Name", "Jana Petersen"],
    ["E-Mail", "jana.petersen@example.de"],
    ["Telefon", "040 123"],
    ["Firma", "Pflegedienst Elbblick"],
    ["Paket-Wunsch", "Premium-System"],
  ],
});

function angebot(partial: Partial<Angebot> = {}): Angebot {
  const inhalt = angebotAusAnfrage(lead, { now: NOW });
  return {
    id: "a1",
    lead_id: lead.id,
    nummer: "A-2026-0001",
    token: "T".repeat(43),
    status: "entwurf",
    created_at: "2026-11-01T10:00:00.000Z",
    updated_at: "2026-11-01T10:00:00.000Z",
    sent_at: null,
    first_viewed_at: null,
    accepted_at: null,
    declined_at: null,
    angenommen_von: null,
    abgelehnt_grund: null,
    ...inhalt,
    ...partial,
  };
}

const pos = (p: Partial<AngebotPosition>): AngebotPosition => ({
  id: "p-x",
  titel: "Extra",
  beschreibung: "",
  menge: 1,
  preis_cent: 0,
  art: "einmalig",
  ...p,
});

describe("Pakete", () => {
  it("bildet die Formular-Labels, Namen und Slugs ab; „Empfehlung gewünscht“ ergibt keins", () => {
    assert.equal(paketSlugAus(PACKAGE_LABELS.starter), "starter");
    assert.equal(paketSlugAus(PACKAGE_LABELS.business), "business");
    assert.equal(paketSlugAus(PACKAGE_LABELS.premium), "premium");
    assert.equal(paketSlugAus(PACKAGE_LABELS.studio), "studio");
    assert.equal(paketSlugAus(PACKAGE_LABELS.unsicher), null);
    assert.equal(paketSlugAus("Premium"), "premium");
    assert.equal(paketSlugAus("  sitalo   studio "), "studio");
    assert.equal(paketSlugAus("business"), "business");
    assert.equal(paketSlugAus("Paket Starter (ab 599 €)"), "starter");
    assert.equal(paketSlugAus("Etwas ganz anderes"), null);
    assert.equal(paketSlugAus(undefined), null);
  });

  it("Paket aus „Paket“ vor „Paket-Wunsch“, sonst Business", () => {
    assert.equal(paketAusAnfrage(lead), "premium");
    assert.equal(
      paketAusAnfrage({
        fields: [
          ["Paket", "Starter"],
          ["Paket-Wunsch", "Premium-System"],
        ],
      }),
      "starter",
    );
    assert.equal(
      paketAusAnfrage({ fields: [["Paket-Wunsch", "Empfehlung gewünscht"]] }),
      "business",
    );
    assert.equal(paketAusAnfrage({ fields: [] }), "business");
  });

  it("Preise kommen ausschließlich aus lib/pakete-data.ts (brutto, wie auf der Website)", () => {
    // 299900 → „2.999“: die Zahl so, wie sie auf der Website steht.
    const euroText = (cent: number) =>
      formatEuro(cent).replace(/,00\u00A0€$/, "");
    for (const p of PAKETE) {
      const [einmalig, monatlich] = paketPositionen(p.slug);
      assert.ok(einmalig.preis_cent > 0 && einmalig.preis_cent % 100 === 0);
      assert.ok(monatlich.preis_cent > 0 && monatlich.preis_cent % 100 === 0);
      assert.ok(
        p.setup.includes(`${euroText(einmalig.preis_cent)}\u00A0€`),
        `${p.slug}: ${p.setup}`,
      );
      assert.ok(
        p.monthly.includes(`${euroText(monatlich.preis_cent)}\u00A0€`),
        `${p.slug}: ${p.monthly}`,
      );
      assert.equal(einmalig.preis_cent, centAusPreistext(p.setup));
      assert.equal(monatlich.preis_cent, centAusPreistext(p.monthly));
      assert.equal(einmalig.titel, `Website-Paket ${p.name}`);
      assert.equal(einmalig.art, "einmalig");
      assert.equal(einmalig.id, `paket-${p.slug}-einmalig`);
      assert.equal(
        monatlich.titel,
        `Monatsbeitrag ${p.name}: Hosting, Updates, kleine Änderungen`,
      );
      assert.equal(monatlich.art, "monatlich");
      assert.ok(einmalig.beschreibung.includes(" · "));
      assert.ok(!/hosting|kleine änderung/i.test(einmalig.beschreibung));
      assert.ok(monatlich.beschreibung.includes("Hosting in der EU"));
      assert.ok(
        einmalig.beschreibung.length <= ANGEBOT_GRENZEN.positionBeschreibung,
      );
    }
    assert.equal(centAusPreistext("ab 2.999\u00A0€"), 299900);
    assert.equal(centAusPreistext("ab 59\u00A0€ / Monat"), 5900);
  });

  it("jede Leistung des Pakets steht ungekürzt im Angebot, laufende nur im Monatsbeitrag", () => {
    for (const p of PAKETE) {
      const [einmalig, monatlich] = paketPositionen(p.slug);
      const einmal = einmalig.beschreibung.split(" · ");
      const laufend = monatlich.beschreibung.split(" · ");
      for (const c of p.contents) {
        // Das Hosting steht im Monatsbeitrag mit eigenem Wortlaut.
        if (/^Hosting/.test(c)) {
          assert.ok(!einmal.includes(c), `${p.slug}: ${c}`);
          continue;
        }
        const imMonat = /pro Monat|bevorzugt|regelmäßig/i.test(c);
        assert.equal(einmal.includes(c), !imMonat, `${p.slug}: ${c}`);
        assert.equal(laufend.includes(c), imMonat, `${p.slug}: ${c}`);
      }
      assert.equal(new Set([...einmal, ...laufend]).size, einmal.length + laufend.length);
      assert.equal(einmal[0], "Texte: Sie schicken Stichpunkte, wir formulieren");
      // Beide passen durch die Prüfung beim Speichern, auch die längste Liste.
      for (const b of [einmalig.beschreibung, monatlich.beschreibung])
        assert.ok(b.length <= ANGEBOT_GRENZEN.positionBeschreibung, `${p.slug}: ${b.length}`);
    }
  });

  it("Paketwechsel ersetzt nur die Paket-Positionen an ihrer Stelle", () => {
    const eigene = pos({
      id: "p-eigen",
      titel: "Logo-Anpassung",
      preis_cent: 15000,
    });
    const start = [...paketPositionen("business"), eigene];
    const next = paketWechseln(start, "studio");
    assert.deepEqual(
      next.map((p) => p.id),
      ["paket-studio-einmalig", "paket-studio-monatlich", "p-eigen"],
    );
    assert.equal(next[2], eigene);
    assert.equal(paketAusPositionen(next), "studio");

    // Eigene Position vorn, Monatsbeitrag entfernt: bleibt so.
    const ohneMonat = [eigene, paketPositionen("business")[0]];
    assert.deepEqual(
      paketWechseln(ohneMonat, "starter").map((p) => p.id),
      ["p-eigen", "paket-starter-einmalig"],
    );

    // Gar keine Paket-Position: beide nach vorn.
    assert.deepEqual(
      paketWechseln([eigene], "premium").map((p) => p.id),
      ["paket-premium-einmalig", "paket-premium-monatlich", "p-eigen"],
    );
    assert.equal(paketAusPositionen([eigene]), null);
  });
});

describe("angebotAusAnfrage", () => {
  it("Standard-Angebot mit Kunde, zwei Paket-Positionen, Texten und 30 Tagen Gültigkeit", () => {
    const a = angebotAusAnfrage(lead, { now: NOW });
    assert.equal(a.kunde_name, "Jana Petersen");
    assert.equal(a.kunde_firma, "Pflegedienst Elbblick");
    assert.equal(a.kunde_email, "jana.petersen@example.de");
    assert.equal(a.titel, "Angebot: Website für Pflegedienst Elbblick");
    assert.ok(a.einleitung.startsWith("Guten Tag Jana Petersen,\n\n"));
    assert.ok(a.einleitung.includes("Sie"));
    assert.ok(!/Herr|Frau/.test(a.einleitung));
    assert.deepEqual(
      a.positionen.map((p) => p.id),
      ["paket-premium-einmalig", "paket-premium-monatlich"],
    );
    assert.equal(a.ust_satz, 19);
    assert.equal(a.gueltig_bis, "2026-12-01");
    for (const teil of [
      "Festpreise",
      "Test-Link",
      "meist 2–\u20603\u00A0Wochen ab vollständigen Unterlagen",
      "Korrekturen: Eine Runde ist im Preis. Sie schicken uns Ihre Änderungswünsche gesammelt.",
      "Eigentum: Die Domain läuft auf Ihren Namen. Inhalte und Quellcode (alle Dateien der Seite) gehören Ihnen. Wechseln Sie den Anbieter, übergeben wir Ihnen alles.",
      "Der Monatsbeitrag beginnt mit dem Livegang",
      "Mindestlaufzeit 6 Monate, danach monatlich kündbar",
      "Alle Preise inkl. 19\u00A0% USt.",
      "gilt bis zum 1. Dezember 2026",
    ])
      assert.ok(a.hinweise.includes(teil), teil);
    assert.ok(!/zzgl|zuzüglich|netto/i.test(a.hinweise));
    // Erfüllt die eigene Prüfung bis auf nichts.
    assert.deepEqual(parseAngebotInhalt(a), { ok: true, inhalt: a });
  });

  it("Gültig bis zählt ab dem Hamburger Kalendertag", () => {
    // 31.10. 23:30 UTC ist in Hamburg schon der 1.11.
    const a = angebotAusAnfrage(lead, {
      now: new Date("2026-10-31T23:30:00Z"),
    });
    assert.equal(a.gueltig_bis, "2026-12-01");
  });

  it("ohne Name und Firma: neutrale Anrede und Titel; unsichere Adresse fällt weg", () => {
    const a = angebotAusAnfrage(
      {
        reply_to: "ute@firma.de?bcc=fremd@evil.de",
        fields: [["Nachricht", "Hallo"]],
      },
      { now: NOW, ustSatz: 0, paket: "starter" },
    );
    assert.equal(a.kunde_name, "");
    assert.equal(a.kunde_firma, null);
    assert.equal(a.kunde_email, null);
    assert.equal(a.titel, "Angebot: Ihre neue Website");
    assert.ok(a.einleitung.startsWith("Guten Tag,\n\n"));
    assert.ok(a.einleitung.includes("für Ihre neue Website"));
    assert.ok(
      a.hinweise.includes("Gemäß § 19 UStG wird keine Umsatzsteuer berechnet."),
    );
    assert.ok(!a.hinweise.includes("19 %"));
    assert.ok(a.hinweise.includes("oft 1–\u20602\u00A0Werktage"));
  });

  it("E-Mail aus reply_to, wenn das Feld fehlt; Name als Titel ohne Firma", () => {
    const a = angebotAusAnfrage(
      {
        reply_to: "lars@tischlerei-wendt.de",
        fields: [["Name", "Lars Wendt"]],
      },
      { now: NOW },
    );
    assert.equal(a.kunde_email, "lars@tischlerei-wendt.de");
    assert.equal(a.titel, "Angebot: Website für Lars Wendt");
    assert.equal(paketAusPositionen(a.positionen), "business");
  });

  it("USt-Standard aus ANGEBOT_UST_SATZ: nur '0' ergibt 0", () => {
    assert.equal(ustSatzAusUmgebung("0"), 0);
    assert.equal(ustSatzAusUmgebung(" 0 "), 0);
    assert.equal(ustSatzAusUmgebung("19"), 19);
    assert.equal(ustSatzAusUmgebung(undefined), 19);
    assert.equal(ustSatzAusUmgebung("7"), 19);
  });
});

describe("Hinweise synchron halten", () => {
  const a = angebotAusAnfrage(lead, { now: NOW });
  const k = hinweisKontext(a);

  it("ersetzt Datum, Steuersatz und Dauer, wenn sie noch wortgleich dastehen", () => {
    const text = syncHinweise(a.hinweise, k, {
      ...k,
      gueltig_bis: "2026-12-24",
      ust_satz: 0,
      paket: "starter",
    });
    assert.ok(text.includes("gilt bis zum 24. Dezember 2026"));
    assert.ok(!text.includes("1. Dezember 2026"));
    assert.ok(text.includes("§ 19 UStG"));
    assert.ok(text.includes("oft 1–\u20602\u00A0Werktage"));
    assert.equal(
      text,
      standardHinweise({
        ...k,
        gueltig_bis: "2026-12-24",
        ust_satz: 0,
        paket: "starter",
      }),
    );
  });

  it("entfernt den Monatsbeitrag-Absatz und fügt ihn wieder an seiner Stelle ein", () => {
    const ohne = syncHinweise(a.hinweise, k, { ...k, monatlich: false });
    assert.ok(!ohne.includes("Monatsbeitrag"));
    assert.ok(!ohne.includes("\n\n\n"));
    const wieder = syncHinweise(ohne, { ...k, monatlich: false }, k);
    assert.equal(wieder, a.hinweise);
  });

  it("erkennt die Dauer auch mit normalem Leerzeichen (ältere Entwürfe)", () => {
    const alt = a.hinweise.replace("2–\u20603\u00A0Wochen", "2–3 Wochen");
    assert.notEqual(alt, a.hinweise);
    const text = syncHinweise(alt, k, { ...k, paket: "starter" });
    assert.ok(text.includes("oft 1–\u20602\u00A0Werktage"));
    assert.ok(!text.includes("2–3 Wochen"));
  });

  it("Absätze in fester Reihenfolge, die Korrekturrunde nur mit Paket", () => {
    const koepfe = (text: string) =>
      text.split("\n\n").map((s) => s.split(" ")[0]);
    assert.deepEqual(koepfe(standardHinweise(k)), [
      "Alle",
      "Ablauf:",
      "Korrekturen:",
      "Eigentum:",
      "Der",
      "Alle",
      "Dieses",
    ]);
    const ohne = standardHinweise({ ...k, paket: null });
    assert.ok(!ohne.includes("Korrekturen:"));
    assert.ok(ohne.includes("Eigentum:"));
    for (const p of PAKETE)
      assert.ok(
        standardHinweise({ ...k, paket: p.slug }).includes(
          p.slug === "studio"
            ? "Korrekturen: Bis zu drei Runden sind im Preis."
            : "Korrekturen: Eine Runde ist im Preis.",
        ),
        p.slug,
      );
  });

  it("Wechsel Business zu Studio ändert die Korrekturrunde und zurück", () => {
    const business = { ...k, paket: "business" as const };
    const studio = { ...k, paket: "studio" as const };
    const start = standardHinweise(business);
    const next = syncHinweise(start, business, studio);
    assert.equal(next, standardHinweise(studio));
    assert.ok(!next.includes("Eine Runde ist im Preis."));
    assert.equal(syncHinweise(next, studio, business), start);
    // Ohne Paket entfällt der Absatz, mit Paket kommt er an seine Stelle.
    const ohne = syncHinweise(start, business, { ...k, paket: null });
    assert.equal(ohne, standardHinweise({ ...k, paket: null }));
    assert.equal(syncHinweise(ohne, { ...k, paket: null }, business), start);
  });

  it("zweiter Abgleich in der Server Action verdoppelt keinen eingefügten Absatz", () => {
    const vorher = { ...k, paket: null, monatlich: false };
    const imEditor = syncHinweise(standardHinweise(vorher), vorher, k);
    assert.equal(imEditor, a.hinweise);
    assert.equal(syncHinweise(imEditor, vorher, k), a.hinweise);
  });

  it("Entwurf mit dem alten Standardtext bleibt heil und bekommt keine neuen Absätze", () => {
    // So stand der Standardtext in Entwürfen vor „Korrekturen“ und „Eigentum“.
    const alterText = (kontext: typeof k) =>
      standardHinweise(kontext)
        .split("\n\n")
        .filter((s) => !/^(Korrekturen|Eigentum):/.test(s))
        .join("\n\n");
    const alt = alterText(k);
    assert.equal(alt.split("\n\n").length, 5);
    assert.equal(syncHinweise(alt, k, k), alt);
    const studio = {
      ...k,
      paket: "studio" as const,
      gueltig_bis: "2026-12-24",
    };
    assert.equal(syncHinweise(alt, k, studio), alterText(studio));
    const ohneMonat = { ...k, monatlich: false };
    const ohne = syncHinweise(alt, k, ohneMonat);
    assert.equal(ohne, alterText(ohneMonat));
    assert.equal(syncHinweise(ohne, ohneMonat, k), alt);
  });

  it("umformulierte Korrekturrunde bleibt beim Paketwechsel stehen", () => {
    const eigen = a.hinweise.replace(
      "Eine Runde ist im Preis.",
      "Zwei Runden sind im Preis.",
    );
    const text = syncHinweise(eigen, k, { ...k, paket: "studio" });
    assert.ok(text.includes("Korrekturen: Zwei Runden sind im Preis."));
    assert.ok(!text.includes("Bis zu drei Runden"));
  });

  it("lässt eigenen Text in Ruhe", () => {
    const eigen =
      "Zahlung: 50 % bei Auftrag.\n\nDieses Angebot gilt bis zum 1. Dezember 2026.";
    assert.equal(
      syncHinweise(eigen, k, { ...k, gueltig_bis: "2026-12-10" }),
      "Zahlung: 50 % bei Auftrag.\n\nDieses Angebot gilt bis zum 10. Dezember 2026.",
    );
    assert.equal(
      syncHinweise("Nur Eigenes.", k, { ...k, monatlich: false }),
      "Nur Eigenes.",
    );
    assert.equal(syncHinweise("", { ...k, monatlich: false }, k), "");
    assert.equal(syncHinweise(a.hinweise, k, k), a.hinweise);
  });
});

describe("Beträge", () => {
  it("formatEuro: de-DE mit geschütztem Leerzeichen vor €", () => {
    assert.equal(formatEuro(0), "0,00 €");
    assert.equal(formatEuro(5), "0,05 €");
    assert.equal(formatEuro(99900), "999,00 €");
    assert.equal(formatEuro(129950), "1.299,50 €");
    assert.equal(formatEuro(100_000_000), "1.000.000,00 €");
    assert.equal(formatEuro(-1050), "-10,50 €");
  });

  it("parseEuroEingabe: deutsche und englische Schreibweise", () => {
    const ok: [string, number][] = [
      ["1.299,50", 129950],
      ["1299.5", 129950],
      ["1299,5", 129950],
      ["1299,50 €", 129950],
      ["1.299", 129900],
      ["2.999", 299900],
      ["1.000.000", 100_000_000],
      ["1,299.50", 129950],
      ["999", 99900],
      [" 999 € ", 99900],
      ["0", 0],
      ["0,99", 99],
      [",5", 50],
      ["12.5", 1250],
      ["1299,", 129900],
    ];
    for (const [input, cent] of ok)
      assert.equal(parseEuroEingabe(input), cent, input);
    for (const bad of [
      "",
      " ",
      "€",
      "abc",
      "-5",
      "1,2,3",
      "1.2.3",
      "12,3456",
      "1.299.5",
      "1,299,50",
      "1e3",
      "1.299,50,1",
      // Komma ist das Dezimalzeichen: drei Nachkommastellen sind ein
      // Tippfehler, kein Tausenderbetrag (sonst 1.000-facher Preis).
      "1,299",
      "0,499",
      "12,345",
      "1,000,000",
      "0.499",
      "0.499,50",
    ])
      assert.equal(parseEuroEingabe(bad), null, bad);
    assert.equal(parseEuroEingabe(12 as unknown), null);
  });

  it("centZuEingabe ist umkehrbar", () => {
    for (const cent of [0, 50, 99900, 129950, 299900, 100_000_000, 12345678]) {
      assert.equal(parseEuroEingabe(centZuEingabe(cent)), cent, String(cent));
    }
    assert.equal(centZuEingabe(129950), "1.299,50");
    assert.equal(centZuEingabe(99900), "999");
  });

  it("Summen: Positionen sind brutto, enthaltene USt und netto herausgerechnet", () => {
    const positionen = [
      pos({ menge: 1, preis_cent: 99900 }),
      pos({ menge: 3, preis_cent: 3333 }),
      pos({ art: "monatlich", preis_cent: 9900 }),
    ];
    const s = berechneSummen(positionen, 19);
    // 999,00 + 3 × 33,33 = 1.098,99 € brutto; USt = 109.899 · 19 / 119
    // = 17.546,6… → 17.547 Cent; netto = 109.899 − 17.547.
    assert.deepEqual(s.einmalig, { brutto: 109899, ust: 17547, netto: 92352 });
    // 99,00 € → USt 15,81 € (1.580,6… Cent), netto 83,19 €.
    assert.deepEqual(s.monatlich, { brutto: 9900, ust: 1581, netto: 8319 });
    const k = berechneSummen(positionen, 0);
    assert.deepEqual(k.einmalig, { netto: 109899, ust: 0, brutto: 109899 });
    assert.deepEqual(k.monatlich, { netto: 9900, ust: 0, brutto: 9900 });
    assert.equal(k.ust_satz, 0);
    assert.deepEqual(berechneSummen([], 19).einmalig, {
      netto: 0,
      ust: 0,
      brutto: 0,
    });
  });

  it("Summen: 999,00 € brutto → 159,50 € USt, 839,50 € netto", () => {
    const s = berechneSummen([pos({ preis_cent: 99900 })], 19);
    assert.deepEqual(s.einmalig, { brutto: 99900, ust: 15950, netto: 83950 });
    assert.equal(formatEuro(s.einmalig.ust), "159,50 €");
    assert.equal(formatEuro(s.einmalig.netto), "839,50 €");
  });

  it("Summen: enthaltene USt kaufmännisch auf Cent gerundet, netto + USt = brutto", () => {
    // brutto − brutto / 1,19, auf ganze Cent gerundet (ab ,5 aufwärts).
    const faelle: [brutto: number, ust: number][] = [
      [1, 0], // 0,16 Cent → 0
      [3, 0], // 0,48 → 0
      [4, 1], // 0,64 → 1
      [100, 16], // 15,97 → 16
      [119, 19], // genau 19
      [5900, 942], // 59 €: 942,02
      [21900, 3497], // 219 €: 3.496,64
      [29900, 4774], // 299 €: 4.773,95
      [59900, 9564], // 599 €: 9.563,87
      [299900, 47883], // 2.999 €: 47.883,19
      [399000, 63706], // 3.990 €: 63.705,88
      [100_000_000, 15_966_387], // 1.000.000 €: 15.966.386,55
    ];
    for (const [brutto, ust] of faelle) {
      const s = berechneSummen([pos({ preis_cent: brutto })], 19).einmalig;
      assert.equal(s.ust, ust, `brutto ${brutto}`);
      assert.equal(s.netto + s.ust, s.brutto);
      assert.equal(s.netto, Math.round(brutto / 1.19), `netto ${brutto}`);
    }
    // Gerundet wird je Summe, nicht je Position: 3 × 4 Cent = 12 Cent
    // enthalten 1,92 → 2 Cent USt (je Position wären es 3 × 1).
    const drei = berechneSummen(
      [pos({ preis_cent: 4 }), pos({ preis_cent: 4 }), pos({ preis_cent: 4 })],
      19,
    );
    assert.deepEqual(drei.einmalig, { brutto: 12, ust: 2, netto: 10 });
    // Ganzzahlig und ohne Ausreißer über viele Beträge.
    for (let b = 0; b <= 50_000; b += 7) {
      const s = berechneSummen([pos({ preis_cent: b })], 19).einmalig;
      assert.ok(Number.isInteger(s.ust) && Number.isInteger(s.netto));
      assert.equal(s.ust, Math.round(b - b / 1.19), `brutto ${b}`);
    }
  });

  it("preisSatz: Bruttobeträge mit „inkl. 19 % USt“, ohne Brutto-Klammer", () => {
    const beide = berechneSummen(
      [pos({ preis_cent: 59900 }), pos({ art: "monatlich", preis_cent: 5900 })],
      19,
    );
    assert.equal(
      preisSatz(beide),
      "599,00 € einmalig und 59,00 € im Monat, jeweils inkl. 19 % USt",
    );
    assert.equal(
      preisSatz(berechneSummen([pos({ preis_cent: 99900 })], 19)),
      "999,00 € einmalig, inkl. 19 % USt",
    );
    assert.equal(
      preisSatz(
        berechneSummen([pos({ art: "monatlich", preis_cent: 9900 })], 19),
      ),
      "99,00 € im Monat, inkl. 19 % USt",
    );
    assert.equal(
      preisSatz(berechneSummen([pos({ preis_cent: 59900 })], 0)),
      "599,00 € einmalig, ohne Umsatzsteuer (§ 19 UStG)",
    );
    assert.equal(preisSatz(berechneSummen([], 19)), "");
    assert.ok(!/brutto|netto|zzgl|zuzüglich/.test(preisSatz(beide)));
  });

  it("preisSatz: Paketpreise kommen brutto aus PAKETE", () => {
    const [einmalig, monatlich] = paketPositionen("business");
    assert.equal(
      preisSatz(berechneSummen([einmalig, monatlich], 19)),
      `${formatEuro(einmalig.preis_cent)} einmalig und ${formatEuro(monatlich.preis_cent)} im Monat, jeweils inkl. 19 % USt`,
    );
  });

  it("ustKurz und ustHinweis: inkl. USt, geschützte Leerzeichen", () => {
    assert.equal(ustKurz(19), "inkl. 19 % USt");
    assert.equal(ustKurz(0), "ohne USt (§ 19 UStG)");
    assert.equal(ustHinweis(19), "Alle Preise inkl. 19 % USt.");
    assert.equal(
      ustHinweis(0),
      "Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.",
    );
  });
});

describe("parseAngebotInhalt", () => {
  const gueltig = () => {
    const a = angebotAusAnfrage(lead, { now: NOW });
    return { ...a, ust_satz: "19", positionen: JSON.stringify(a.positionen) };
  };

  it("nimmt Formularwerte (Text, JSON) an und normalisiert", () => {
    const raw = {
      ...gueltig(),
      kunde_name: "  Jana \n Petersen ",
      kunde_firma: "   ",
      kunde_email: " Info@Bäckerei-Müller.de ",
      einleitung: "Hallo\r\nWelt  ",
      positionen: [
        {
          id: "p-1",
          titel: " Logo ",
          beschreibung: "",
          menge: "2",
          preis: "1.299,50",
          art: "einmalig",
        },
        {
          id: "p-2",
          titel: "",
          beschreibung: "",
          preis: "",
          menge: 1,
          art: "einmalig",
        }, // leer → weg
        {
          id: "p-1",
          titel: "Doppelte ID",
          beschreibung: "x",
          menge: 1,
          preis_cent: 500,
          art: "monatlich",
        },
      ],
    };
    const r = parseAngebotInhalt(raw);
    assert.ok(r.ok, JSON.stringify(!r.ok && r.fehler));
    if (!r.ok) return;
    assert.equal(r.inhalt.kunde_name, "Jana Petersen");
    assert.equal(r.inhalt.kunde_firma, null);
    assert.match(
      r.inhalt.kunde_email ?? "",
      /^Info@xn--bckerei-mller-[a-z0-9]+\.de$/,
    );
    assert.equal(r.inhalt.einleitung, "Hallo\nWelt");
    assert.equal(r.inhalt.ust_satz, 19);
    assert.equal(r.inhalt.positionen.length, 2);
    assert.deepEqual(
      { ...r.inhalt.positionen[0] },
      {
        id: "p-1",
        titel: "Logo",
        beschreibung: "",
        menge: 2,
        preis_cent: 129950,
        art: "einmalig",
      },
    );
    assert.notEqual(r.inhalt.positionen[1].id, "p-1");
    assert.match(r.inhalt.positionen[1].id, /^p-[A-Za-z0-9_-]{12}$/);
  });

  it("meldet Fehler je Feld (Positionen mit ihrem Index)", () => {
    const r = parseAngebotInhalt({
      ...gueltig(),
      kunde_name: "",
      titel: "x".repeat(161),
      kunde_email: "kunde@firma.de?bcc=fremd@evil.de",
      gueltig_bis: "2026-02-30",
      ust_satz: "7",
      einleitung: "x".repeat(2001),
      positionen: [
        { id: "a", titel: "Gut", menge: 1, preis_cent: 100, art: "einmalig" },
        {
          id: "b",
          titel: "",
          beschreibung: "nur Text",
          menge: 0,
          preis: "1.000.000,01",
          art: "jährlich",
        },
      ],
    });
    assert.equal(r.ok, false);
    if (r.ok) return;
    assert.deepEqual(Object.keys(r.fehler).sort(), [
      "einleitung",
      "gueltig_bis",
      "kunde_email",
      "kunde_name",
      "positionen.1.art",
      "positionen.1.menge",
      "positionen.1.preis_cent",
      "positionen.1.titel",
      "titel",
      "ust_satz",
    ]);
    assert.equal(r.fehler.kunde_name, "Name fehlt.");
    assert.equal(r.fehler.titel, "Höchstens 160 Zeichen.");
    assert.equal(r.fehler.einleitung, "Höchstens 2.000 Zeichen.");
    assert.equal(r.fehler["positionen.1.menge"], "Menge: 1 bis 999.");
    assert.match(
      r.fehler["positionen.1.preis_cent"],
      /^Betrag ungültig, z\. B\. 999 oder 2\.999,50/,
    );
  });

  it("leerer Preis heißt „fehlt“, nicht „ungültig“", () => {
    const one = (preis: unknown) =>
      parseAngebotInhalt({
        ...gueltig(),
        positionen: [
          {
            id: "a",
            titel: "Logo",
            beschreibung: "",
            menge: 1,
            preis,
            art: "einmalig",
          },
        ],
      });
    for (const preis of ["", "   ", undefined]) {
      const r = one(preis);
      assert.equal(r.ok, false);
      if (!r.ok)
        assert.equal(
          r.fehler["positionen.0.preis_cent"],
          "Bitte einen Preis eintragen (0 ist erlaubt).",
        );
    }
    const r = one("abc");
    assert.equal(r.ok, false);
    if (!r.ok)
      assert.equal(
        r.fehler["positionen.0.preis_cent"],
        "Betrag ungültig, z. B. 999 oder 2.999,50 (höchstens 1.000.000 €).",
      );
  });

  it("Grenzen: Menge 1–999, Betrag 0 bis 1.000.000 €, höchstens 30 Positionen", () => {
    const one = (p: Record<string, unknown>) =>
      parseAngebotInhalt({
        ...gueltig(),
        positionen: [
          {
            id: "a",
            titel: "T",
            art: "einmalig",
            menge: 1,
            preis_cent: 0,
            ...p,
          },
        ],
      });
    assert.ok(one({ menge: 999, preis_cent: 100_000_000 }).ok);
    assert.ok(!one({ menge: 1000 }).ok);
    assert.ok(!one({ menge: 1.5 }).ok);
    assert.ok(!one({ preis_cent: 100_000_001 }).ok);
    assert.ok(!one({ preis_cent: -1 }).ok);
    assert.ok(!one({ preis_cent: 12.5 }).ok);
    assert.ok(one({ preis_cent: "0" }).ok);
    const viele = Array.from({ length: 31 }, (_, i) => ({
      id: `p${i}`,
      titel: `P${i}`,
      menge: 1,
      preis_cent: 1,
      art: "einmalig",
    }));
    const r = parseAngebotInhalt({ ...gueltig(), positionen: viele });
    assert.equal(r.ok, false);
    if (!r.ok) assert.equal(r.fehler.positionen, "Höchstens 30 Positionen.");
    assert.ok(
      parseAngebotInhalt({ ...gueltig(), positionen: viele.slice(0, 30) }).ok,
    );
  });

  it("Keine Positionen sind beim Speichern erlaubt (erst beim Senden nicht)", () => {
    const r = parseAngebotInhalt({ ...gueltig(), positionen: "[]" });
    assert.ok(r.ok);
    const kaputt = parseAngebotInhalt({
      ...gueltig(),
      positionen: "{kein json",
    });
    assert.equal(kaputt.ok, false);
    assert.ok(!parseAngebotInhalt(null).ok);
    assert.ok(!parseAngebotInhalt({ ...gueltig(), kunde_name: 5 }).ok);
  });

  it("angebotRohAusFormData liest das Editor-Formular", () => {
    const a = angebotAusAnfrage(lead, { now: NOW });
    const fd = new FormData();
    fd.set("kunde_name", a.kunde_name);
    fd.set("kunde_firma", a.kunde_firma ?? "");
    fd.set("kunde_email", a.kunde_email ?? "");
    fd.set("titel", a.titel);
    fd.set("einleitung", a.einleitung);
    fd.set("hinweise", a.hinweise);
    fd.set("gueltig_bis", a.gueltig_bis);
    fd.set("ust_satz", "19");
    fd.set("positionen", JSON.stringify(a.positionen));
    fd.set("fremd", "wird ignoriert");
    const raw = angebotRohAusFormData(fd);
    assert.ok(!("fremd" in raw));
    assert.deepEqual(parseAngebotInhalt(raw), { ok: true, inhalt: a });
  });

  it("Einzelprüfungen", () => {
    assert.equal(parseUstSatz("0"), 0);
    assert.equal(parseUstSatz(19), 19);
    assert.equal(parseUstSatz("19 %"), null);
    assert.equal(parseDatum("2026-12-01"), "2026-12-01");
    assert.equal(parseDatum("2026-13-01"), null);
    assert.equal(parseDatum("2019-12-01"), null);
    assert.equal(
      parseZeitstempel("2026-11-01T10:00:00.123456+00:00"),
      "2026-11-01T10:00:00.123456+00:00",
    );
    assert.equal(
      parseZeitstempel("2026-11-01T10:00:00.000Z"),
      "2026-11-01T10:00:00.000Z",
    );
    assert.equal(parseZeitstempel("gestern"), null);
    assert.equal(parseAnnahmeName("  Jana   Petersen "), "Jana Petersen");
    assert.equal(parseAnnahmeName("J"), null);
    assert.equal(parseAnnahmeName("x".repeat(121)), null);
    assert.equal(parseAnnahmeName(undefined), null);
    assert.deepEqual(parseAblehnGrund(""), { grund: null });
    assert.deepEqual(parseAblehnGrund(undefined), { grund: null });
    assert.deepEqual(parseAblehnGrund(" Zu teuer \r\n"), { grund: "Zu teuer" });
    assert.equal(parseAblehnGrund("x".repeat(501)), null);
    assert.equal(parseAblehnGrund(5), null);
    assert.ok(honeypotLeer(""));
    assert.ok(honeypotLeer(null));
    assert.ok(!honeypotLeer("http://spam"));
  });
});

describe("Token und IDs", () => {
  it("Token: 43 Zeichen base64url, jedes Mal anders", () => {
    const seen = new Set<string>();
    for (let i = 0; i < 200; i++) {
      const t = erzeugeToken();
      assert.match(t, /^[A-Za-z0-9_-]{43}$/);
      assert.equal(parseToken(t), t);
      seen.add(t);
    }
    assert.equal(seen.size, 200);
  });

  it("base64Url entspricht Buffer#toString('base64url')", () => {
    for (let n = 0; n < 40; n++) {
      const bytes = new Uint8Array(n);
      globalThis.crypto.getRandomValues(bytes);
      assert.equal(base64Url(bytes), Buffer.from(bytes).toString("base64url"));
    }
  });

  it("parseToken lehnt alles andere ab", () => {
    for (const bad of [
      undefined,
      "",
      "kurz",
      "a".repeat(31),
      "a".repeat(129),
      `${"a".repeat(42)}/`,
      `${"a".repeat(42)}=`,
      5,
    ])
      assert.equal(parseToken(bad), null);
  });

  it("Positions-IDs", () => {
    assert.match(neuePositionId(), /^p-[A-Za-z0-9_-]{12}$/);
    assert.notEqual(neuePositionId(), neuePositionId());
    const leer = leerePosition("monatlich");
    assert.equal(leer.art, "monatlich");
    assert.equal(leer.menge, 1);
    assert.equal(leer.preis_cent, 0);
  });
});

describe("Status", () => {
  it("Übergänge", () => {
    assert.ok(darfWechseln("entwurf", "gesendet"));
    assert.ok(darfWechseln("gesendet", "gesendet"));
    assert.ok(darfWechseln("gesendet", "angenommen"));
    assert.ok(darfWechseln("gesendet", "abgelehnt"));
    assert.ok(darfWechseln("gesendet", "zurueckgezogen"));
    assert.ok(!darfWechseln("entwurf", "angenommen"));
    assert.ok(!darfWechseln("entwurf", "zurueckgezogen"));
    assert.ok(!darfWechseln("angenommen", "gesendet"));
    assert.ok(!darfWechseln("zurueckgezogen", "gesendet"));
    assert.ok(!darfWechseln("abgelehnt", "angenommen"));
    assert.ok(istBearbeitbar("entwurf"));
    assert.ok(istBearbeitbar("gesendet"));
    assert.ok(!istBearbeitbar("angenommen"));
    assert.ok(!istBearbeitbar("abgelehnt"));
    assert.ok(!istBearbeitbar("zurueckgezogen"));
  });

  it("gültig bis einschließlich (Hamburger Tag)", () => {
    // 1.12. 23:30 in Hamburg: noch gültig; 2.12. 00:30: abgelaufen.
    assert.ok(!istAbgelaufen("2026-12-01", new Date("2026-12-01T22:30:00Z")));
    assert.ok(istAbgelaufen("2026-12-01", new Date("2026-12-01T23:30:00Z")));
  });

  it("Kundenansicht", () => {
    const a = angebot({ status: "gesendet" });
    assert.equal(kundenAnsicht(a, NOW), "offen");
    assert.ok(kannAnnehmen(a, NOW));
    assert.equal(
      kundenAnsicht(a, new Date("2026-12-02T10:00:00Z")),
      "abgelaufen",
    );
    assert.ok(!kannAnnehmen(a, new Date("2026-12-02T10:00:00Z")));
    for (const s of [
      "entwurf",
      "angenommen",
      "abgelehnt",
      "zurueckgezogen",
    ] as const) {
      assert.equal(kundenAnsicht({ ...a, status: s }, NOW), s);
      assert.ok(!kannAnnehmen({ ...a, status: s }, NOW));
    }
  });

  it("sendeProbleme", () => {
    assert.deepEqual(sendeProbleme(angebot(), NOW), []);
    assert.deepEqual(sendeProbleme(angebot({ status: "gesendet" }), NOW), []);
    assert.deepEqual(
      sendeProbleme(
        angebot({ kunde_name: " ", positionen: [], gueltig_bis: "2026-10-31" }),
        NOW,
      ),
      [
        "Der Name des Kunden fehlt.",
        "Es gibt noch keine Position.",
        "„Gültig bis“ liegt in der Vergangenheit.",
      ],
    );
    assert.deepEqual(sendeProbleme(angebot({ status: "angenommen" }), NOW), [
      "Ein Angebot im Status „Angenommen“ lässt sich nicht mehr senden.",
    ]);
    // Ohne E-Mail trotzdem sendebereit (Teilen, Link kopieren).
    assert.deepEqual(sendeProbleme(angebot({ kunde_email: null }), NOW), []);
  });

  it("statusZeile", () => {
    assert.equal(statusZeile(angebot(), NOW), "Entwurf");
    const sent = angebot({
      status: "gesendet",
      sent_at: "2026-11-01T13:02:00Z",
    });
    assert.equal(statusZeile(sent, NOW), "Gesendet am 1.11., 14:02");
    assert.equal(
      statusZeile({ ...sent, first_viewed_at: "2026-11-02T08:15:00Z" }, NOW),
      "Vom Kunden geöffnet am 2.11., 09:15",
    );
    assert.equal(
      statusZeile(sent, new Date("2026-12-05T10:00:00Z")),
      "Gesendet am 1.11., 14:02 · abgelaufen",
    );
    assert.equal(
      statusZeile(
        angebot({
          status: "angenommen",
          accepted_at: "2026-11-03T09:00:00Z",
          angenommen_von: "Jana Petersen",
        }),
        NOW,
      ),
      "Angenommen am 3.11., 10:00 von Jana Petersen",
    );
    assert.equal(
      statusZeile(
        angebot({ status: "abgelehnt", declined_at: "2026-11-03T09:00:00Z" }),
        NOW,
      ),
      "Abgelehnt am 3.11., 10:00",
    );
    assert.equal(
      statusZeile(angebot({ status: "zurueckgezogen" }), NOW),
      "Zurückgezogen",
    );
    assert.equal(
      formatZeitpunkt("2025-12-31T22:59:00Z", NOW),
      "31.12.2025, 23:59",
    );
  });

  it("Hinweis auf der Karte: angenommen vor gesendet, Entwürfe still", () => {
    const k = (
      status: Angebot["status"],
      first_viewed_at: string | null = null,
      nummer = "A-2026-0001",
    ) => ({
      status,
      first_viewed_at,
      nummer,
    });
    assert.equal(angebotHinweis([]), null);
    assert.equal(
      angebotHinweis([k("entwurf"), k("zurueckgezogen"), k("abgelehnt")]),
      null,
    );
    assert.deepEqual(angebotHinweis([k("gesendet")]), {
      status: "gesendet",
      text: "Angebot gesendet",
      nummer: "A-2026-0001",
    });
    assert.equal(
      angebotHinweis([k("gesendet", "2026-11-01T10:00:00Z")])?.text,
      "Angebot geöffnet",
    );
    assert.deepEqual(
      angebotHinweis([k("gesendet"), k("angenommen", null, "A-2026-0002")]),
      {
        status: "angenommen",
        text: "Angebot angenommen",
        nummer: "A-2026-0002",
      },
    );
    const map = angeboteNachAnfrage([
      { lead_id: "x", n: 1 },
      { lead_id: "y", n: 2 },
      { lead_id: "x", n: 3 },
    ]);
    assert.deepEqual(
      map.get("x")?.map((r) => r.n),
      [1, 3],
    );
  });
});

describe("Texte rund ums Senden", () => {
  // Bruttopreise wie Business (999 € einmalig, 99 € im Monat), fest im
  // Test, damit er nicht an den Paketpreisen hängt.
  const a = angebot({
    status: "gesendet",
    positionen: [
      pos({ id: "e1", titel: "Website-Paket", preis_cent: 99900 }),
      pos({
        id: "m1",
        titel: "Monatsbeitrag",
        art: "monatlich",
        preis_cent: 9900,
      }),
    ],
  });

  it("Kunden-Mail: Betreff, Sie-Form, Preis, Gültigkeit, Link", () => {
    const m = kundenMail(a, "https://www.sitalo.de");
    assert.equal(m.subject, "Ihr Angebot A-2026-0001 von Sitalo Webdesign");
    assert.ok(m.body.startsWith("Guten Tag Jana Petersen,"));
    assert.ok(m.body.includes(`https://www.sitalo.de/angebot/${a.token}`));
    assert.ok(
      m.body.includes(
        "Preis: 999,00 € einmalig und 99,00 € im Monat, jeweils inkl. 19 % USt.",
      ),
      m.body,
    );
    assert.ok(!/zzgl|zuzüglich|netto|brutto/i.test(m.body));
    assert.ok(m.body.includes("gilt bis zum 1. Dezember 2026"));
    assert.ok(!/ /.test(m.body));
    assert.ok(!/\bdu\b|\bdein/i.test(m.body));
    const href = kundenMailHref(a, "https://www.sitalo.de");
    assert.ok(
      href?.startsWith(
        "mailto:jana.petersen@example.de?subject=Ihr%20Angebot%20A-2026-0001",
      ),
    );
    assert.equal(kundenMailHref({ ...a, kunde_email: null }), null);
    assert.equal(
      kundenMailHref({ ...a, kunde_email: "x@y.de?bcc=z@evil.de" }),
      null,
    );
  });

  it("Teilen und Links", () => {
    const t = teilenDaten(a, "https://www.sitalo.de");
    assert.equal(t.url, `https://www.sitalo.de/angebot/${a.token}`);
    assert.equal(t.title, "Ihr Angebot A-2026-0001 von Sitalo Webdesign");
    assert.ok(t.text.includes("Gültig bis zum 1. Dezember 2026."));
    assert.equal(
      t.text,
      "Ihr Angebot A-2026-0001 von Sitalo Webdesign: 999,00 € einmalig und 99,00 € im Monat, jeweils inkl. 19 % USt. Gültig bis zum 1. Dezember 2026.",
    );
    assert.equal(angebotUrl("abc", "https://x.de"), "https://x.de/angebot/abc");
    assert.equal(editorPfad("l1", "a1"), "/admin/anfragen/l1/angebot/a1");
  });

  it("Benachrichtigung an den Inhaber, ohne Token", () => {
    const n = inhaberBenachrichtigung(
      "angenommen",
      {
        ...a,
        accepted_at: "2026-11-02T13:05:00Z",
        angenommen_von: "J. Petersen",
      },
      "https://www.sitalo.de",
    );
    assert.equal(
      n.subject,
      "Angebot A-2026-0001 angenommen: Pflegedienst Elbblick (Jana Petersen)",
    );
    assert.ok(n.text.includes("Angenommen von: J. Petersen"));
    assert.ok(
      n.text.includes(
        "Preis: 999,00 € einmalig und 99,00 € im Monat, jeweils inkl. 19 % USt",
      ),
      n.text,
    );
    assert.ok(n.text.includes("2. November 2026 um 14:05 Uhr"));
    assert.ok(
      n.text.includes(`https://www.sitalo.de/admin/anfragen/${a.lead_id}`),
    );
    assert.ok(!n.text.includes(a.token));
    const d = inhaberBenachrichtigung("abgelehnt", {
      ...a,
      kunde_firma: null,
      declined_at: "2026-11-02T13:05:00Z",
      abgelehnt_grund: "Zu teuer",
    });
    assert.equal(d.subject, "Angebot A-2026-0001 abgelehnt: Jana Petersen");
    assert.ok(d.text.includes("Grund:\nZu teuer"));
  });

  it("Bestätigung an den Kunden: Beleg mit Positionen, Summen, Hinweisen, Link", () => {
    const b = kundenBestaetigung(
      {
        ...a,
        accepted_at: "2026-11-02T13:05:00Z",
        angenommen_von: "J. Petersen",
      },
      "https://www.sitalo.de",
    );
    assert.equal(b.subject, "Bestätigung: Angebot A-2026-0001 angenommen");
    assert.ok(b.text.startsWith("Guten Tag Jana Petersen,"));
    assert.ok(b.text.includes("Angenommen am: 2. November 2026 um 14:05 Uhr"));
    assert.ok(b.text.includes("Angenommen von: J. Petersen"));
    assert.ok(b.text.includes("Einmalige Leistungen:"));
    assert.ok(b.text.includes("Monatliche Leistungen:"));
    // Positionen brutto, Summen: Gesamt inkl. USt, enthaltene USt, netto.
    assert.ok(b.text.includes("- Website-Paket: 999,00 €"), b.text);
    assert.ok(b.text.includes("- Monatsbeitrag: 99,00 € im Monat"));
    assert.ok(
      b.text.includes(
        "Summe einmalig: 999,00 € inkl. 19 % USt (darin enthalten 159,50 € USt, netto 839,50 €)",
      ),
      b.text,
    );
    assert.ok(
      b.text.includes(
        "Summe monatlich: 99,00 € im Monat inkl. 19 % USt (darin enthalten 15,81 € USt, netto 83,19 €)",
      ),
      b.text,
    );
    assert.ok(!/zzgl|zuzüglich/i.test(b.text));
    assert.ok(
      b.text.includes(
        `Hinweise:\n${a.hinweise.trim().replace(/[\u00A0\u202F]/g, " ")}`,
      ),
    );
    assert.ok(b.text.includes(`https://www.sitalo.de/angebot/${a.token}`));
    assert.ok(!/\u00A0/.test(b.text));
    assert.ok(!/\bdu\b|\bdein/i.test(b.text));

    const klein = kundenBestaetigung({ ...a, ust_satz: 0 });
    assert.ok(
      klein.text.includes(
        "Summe einmalig: 999,00 € (keine Umsatzsteuer nach § 19 UStG)",
      ),
    );
  });

  it("Datumsformate", () => {
    assert.equal(formatDatumLang("2026-12-01"), "1. Dezember 2026");
  });
});

describe("Zeilen und Verlauf", () => {
  it("angebotAusZeile: kaputte Positionen fallen weg, Steuersatz 0/19", () => {
    const a = angebotAusZeile({
      ...angebot(),
      ust_satz: "0",
      positionen: [
        {
          id: "ok",
          titel: "Gut",
          beschreibung: null,
          menge: 1,
          preis_cent: 100,
          art: "einmalig",
        },
        { id: "x", titel: "Art fehlt", menge: 1, preis_cent: 1 },
        "Unsinn",
        {
          id: "y",
          titel: "Menge krumm",
          menge: 1.5,
          preis_cent: 1,
          art: "monatlich",
        },
      ],
    });
    assert.equal(a.ust_satz, 0);
    assert.deepEqual(a.positionen, [
      {
        id: "ok",
        titel: "Gut",
        beschreibung: "",
        menge: 1,
        preis_cent: 100,
        art: "einmalig",
      },
    ]);
    assert.deepEqual(angebotAusZeile(null).positionen, []);
    assert.equal(angebotAusZeile({ status: "quatsch" }).status, "entwurf");
  });

  it("oeffentlicheSicht: keine Anfrage-ID, kein Token, keine E-Mail", () => {
    const o = oeffentlicheSicht(angebot()) as Record<string, unknown>;
    assert.deepEqual(Object.keys(o).sort(), [...ANGEBOT_PUBLIC_COLUMNS].sort());
    for (const k of [
      "id",
      "lead_id",
      "token",
      "kunde_email",
      "first_viewed_at",
      "abgelehnt_grund",
    ])
      assert.ok(!(k in o), k);
  });

  it("Verlaufszeilen ohne Inhalte", () => {
    const ev = (detail: Record<string, unknown>) => ({
      action: "angebot" as const,
      detail,
    });
    assert.equal(
      eventText(ev({ was: "erstellt", nummer: "A-2026-0001" })),
      "Angebot A-2026-0001 erstellt",
    );
    assert.equal(
      eventText(ev({ was: "gesendet", nummer: "A-2026-0001" })),
      "Angebot A-2026-0001 an den Kunden geschickt",
    );
    assert.equal(
      eventText(ev({ was: "freigegeben", nummer: "A-2026-0001" })),
      "Angebot A-2026-0001 freigegeben, Link aktiv",
    );
    assert.equal(
      eventText(ev({ was: "gesendet", nummer: "A-2026-0001", erneut: true })),
      "Angebot A-2026-0001 erneut an den Kunden geschickt",
    );
    assert.equal(
      eventText(ev({ was: "angesehen", nummer: "A-2026-0001" })),
      "Angebot A-2026-0001 vom Kunden geöffnet",
    );
    assert.equal(
      eventText(ev({ was: "angenommen", nummer: "A-2026-0001" })),
      "Angebot A-2026-0001 angenommen",
    );
    assert.equal(
      eventText(ev({ was: "abgelehnt", nummer: "A-2026-0001" })),
      "Angebot A-2026-0001 abgelehnt",
    );
    assert.equal(
      eventText(ev({ was: "zurueckgezogen", nummer: "A-2026-0001" })),
      "Angebot A-2026-0001 zurückgezogen",
    );
    assert.equal(
      eventText(ev({ was: "verworfen", nummer: "A-2026-0001" })),
      "Angebot A-2026-0001 (Entwurf) verworfen",
    );
    assert.equal(
      eventText(ev({ was: "mail_fehler", nummer: "A-2026-0001" })),
      "Mail an dich zu Angebot A-2026-0001 nicht rausgegangen",
    );
    assert.equal(
      eventText(ev({ was: "bestaetigt", nummer: "A-2026-0001" })),
      "Bestätigungs-Mail an den Kunden zu Angebot A-2026-0001 geschickt",
    );
    assert.equal(
      eventText(ev({ was: "bestaetigung_fehler", nummer: "A-2026-0001" })),
      "Bestätigungs-Mail an den Kunden zu Angebot A-2026-0001 nicht rausgegangen",
    );
    // Fremde Werte erscheinen nicht.
    assert.equal(
      angebotEventText({ was: "<b>", nummer: "<script>" }),
      "Angebot",
    );
  });

  it("nochNichtVerschickt: freigegeben ohne „gesendet“ zu dieser Nummer", () => {
    const e = (was: string, nummer = "A-2026-0001") => ({
      action: "angebot" as const,
      detail: { was, nummer },
    });
    assert.equal(nochNichtVerschickt([], "A-2026-0001"), false);
    assert.equal(
      nochNichtVerschickt([e("freigegeben"), e("erstellt")], "A-2026-0001"),
      true,
    );
    assert.equal(
      nochNichtVerschickt(
        [e("gesendet"), e("freigegeben"), e("erstellt")],
        "A-2026-0001",
      ),
      false,
    );
    // Anderes Angebot derselben Anfrage zählt nicht.
    assert.equal(
      nochNichtVerschickt(
        [e("gesendet", "A-2026-0002"), e("freigegeben")],
        "A-2026-0001",
      ),
      true,
    );
    assert.equal(
      nochNichtVerschickt(
        [{ action: "status" as const, detail: { was: "freigegeben", nummer: "A-2026-0001" } }],
        "A-2026-0001",
      ),
      false,
    );
  });

  it("bestaetigungFehlt: Fehler ohne späteres „bestaetigt“ (Reihenfolge egal)", () => {
    const e = (was: string, created_at: string, nummer = "A-2026-0001") => ({
      action: "angebot" as const,
      created_at,
      detail: { was, nummer },
    });
    assert.equal(bestaetigungFehlt([], "A-2026-0001"), false);
    assert.equal(
      bestaetigungFehlt(
        [
          e("angenommen", "2026-11-01T10:00:00Z"),
          e("bestaetigung_fehler", "2026-11-01T10:00:01Z"),
        ],
        "A-2026-0001",
      ),
      true,
    );
    // Später doch geschickt (neueste zuerst wie aus der Datenbank).
    assert.equal(
      bestaetigungFehlt(
        [
          e("bestaetigt", "2026-11-01T11:00:00Z"),
          e("bestaetigung_fehler", "2026-11-01T10:00:01Z"),
        ],
        "A-2026-0001",
      ),
      false,
    );
    // Anderes Angebot derselben Anfrage zählt nicht; Mail an den Inhaber auch nicht.
    assert.equal(
      bestaetigungFehlt(
        [
          e("bestaetigung_fehler", "2026-11-01T10:00:01Z", "A-2026-0002"),
          e("mail_fehler", "2026-11-01T10:00:02Z"),
        ],
        "A-2026-0001",
      ),
      false,
    );
  });
});

import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { telHref } from "@/lib/admin/links";
import {
  hinweisEmail,
  hinweisHaekchen,
  hinweisName,
  hinweisTelefon,
  hinweisWebsite,
  standZeile,
  TELEFON_HINWEIS,
  TELEFON_LABEL,
  telefonAus,
  telefonGueltig,
} from "@/lib/kontakt-pflicht";

describe("Pflichtangabe Telefon (kontakt-pflicht)", () => {
  it("nimmt übliche Schreibweisen an", () => {
    for (const nummer of [
      "040 1234567",
      "0160 7621876",
      "+49 160 7621876",
      "(040) 12 34 56-7",
      "0049 40 1234567",
      " 0171/2345678 ",
    ])
      assert.ok(telefonGueltig(nummer), nummer);
  });

  it("weist Leeres und Unbrauchbares ab", () => {
    for (const nummer of ["", "   ", "12345", "keine", undefined])
      assert.ok(!telefonGueltig(nummer), String(nummer));
    // Mehr als 17 Ziffern ist keine Telefonnummer.
    assert.ok(!telefonGueltig("123456789012345678"));
  });

  it("gilt genau dann, wenn der Admin die Nummer anrufen kann", () => {
    for (const nummer of ["040 1234567", "12345", "+49 (0)40 123456", "abc"])
      assert.equal(telefonGueltig(nummer), telHref(nummer) !== null, nummer);
  });

  it("findet die Nummer nur unter dem Namen, den der Admin liest", () => {
    assert.equal(TELEFON_LABEL, "Telefon");
    assert.equal(
      telefonAus([
        ["Name", "Lisa Beispiel"],
        ["Telefon", " 040 1234567 "],
      ]),
      "040 1234567",
    );
    assert.equal(telefonAus([["Telefonnummer", "040 1234567"]]), null);
    assert.equal(telefonAus([["Telefon", "123"]]), null);
    assert.equal(telefonAus([["Name", "Lisa Beispiel"]]), null);
  });
});

describe("Hinweise unter den Feldern (kontakt-pflicht)", () => {
  it("Name: mindestens zwei Buchstaben, Leerzeichen zählen nicht", () => {
    const hinweis =
      "Wie dürfen wir Sie ansprechen? Bitte mindestens zwei Buchstaben.";
    for (const wert of ["", "   ", "A", " A "])
      assert.equal(hinweisName(wert), hinweis, `„${wert}“`);
    assert.equal(hinweisName("Jo"), undefined);
  });

  it("E-Mail: leer und unvollständig bekommen verschiedene Hinweise", () => {
    for (const wert of ["", "  "])
      assert.equal(
        hinweisEmail(wert),
        "Bitte tragen Sie Ihre E-Mail-Adresse ein.",
      );
    for (const wert of ["name", "name@", "name@betrieb", "a b@betrieb.de"])
      assert.equal(
        hinweisEmail(wert),
        "Die Adresse sieht noch nicht vollständig aus, etwa name@betrieb.de.",
        wert,
      );
    assert.equal(hinweisEmail(" name@betrieb.de "), undefined);
  });

  it("Telefon: leer fragt nach der Nummer, falsch erklärt das Format", () => {
    assert.equal(
      hinweisTelefon(" "),
      "Unter welcher Nummer erreichen wir Sie?",
    );
    assert.equal(hinweisTelefon("123"), TELEFON_HINWEIS);
    assert.equal(hinweisTelefon("040 1234567"), undefined);
  });

  it("Häkchen", () => {
    assert.equal(
      hinweisHaekchen(false),
      "Bitte noch das Häkchen setzen, damit wir Ihnen antworten dürfen.",
    );
    assert.equal(hinweisHaekchen(true), undefined);
  });

  it("Website: mit und ohne https://, mit Pfad und mit Umlauten", () => {
    for (const wert of [
      "cafe-nordlicht.de",
      "https://www.cafe-nordlicht.de/karte?x=1",
      // Die Handy-Tastatur beginnt gern mit einem großen Buchstaben.
      "Https://cafe-nordlicht.de",
      "müller-bäckerei.de",
    ])
      assert.equal(hinweisWebsite(wert), undefined, wert);
    for (const wert of ["", "cafe", "..de", "test-.de", ".test.de", "a b.de"])
      assert.equal(
        hinweisWebsite(wert),
        "Bitte tragen Sie die Adresse Ihrer Seite ein, etwa cafe-nordlicht.de.",
        `„${wert}“`,
      );
  });

  it("die Zeile beim Knopf nennt, was offen ist", () => {
    assert.equal(standZeile(["Website", "Name"]), "Noch offen: Website, Name");
    assert.equal(standZeile([]), "Alles da. Bereit zum Senden.");
  });
});

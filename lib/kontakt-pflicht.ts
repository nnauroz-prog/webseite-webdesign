/**
 * Pflichtangaben in den Formularen der Website (Anfrage, Durchsicht,
 * Termin): die Prüfregeln und die Hinweise unter den Feldern. Alle drei
 * Formulare lesen sie hier, damit überall dieselben Worte stehen.
 *
 * Telefon ist Pflicht, weil die Website „wir melden uns“ verspricht und
 * sich auf keinen Weg festlegt; damit das in jedem Fall geht, braucht
 * jede Anfrage eine Nummer, unter der man jemanden erreicht. Die Regel
 * ist dieselbe wie beim Anrufen-Knopf im Admin (lib/admin/links.ts): Was
 * dort einen Link ergibt, gilt hier als Nummer. Browser und Server
 * prüfen mit derselben Funktion.
 */
import { telHref } from "@/lib/admin/links";

/** Unter diesem Namen steht die Nummer in den Feldern einer Anfrage; der Admin liest sie genau so. */
export const TELEFON_LABEL = "Telefon";

/** Hinweis, wenn die eingegebene Nummer nicht passt (Formulare und Server). */
export const TELEFON_HINWEIS =
  "Bitte tragen Sie eine Nummer mit Vorwahl ein, etwa 040 1234567.";
/** Platzhalter im leeren Telefonfeld. */
export const TELEFON_PLATZHALTER = "Mobil oder Festnetz";

/** Ist das eine Nummer, die sich anrufen lässt (6 bis 17 Ziffern)? */
export function telefonGueltig(wert: string | undefined): boolean {
  return telHref(wert?.trim()) !== null;
}

/** Die Telefonnummer aus den Feldern einer Anfrage, oder null, wenn sie fehlt oder unbrauchbar ist. */
export function telefonAus(
  fields: readonly (readonly [string, string])[],
): string | null {
  const feld = fields.find(([label]) => label === TELEFON_LABEL);
  return feld && telefonGueltig(feld[1]) ? feld[1].trim() : null;
}

/* ---------- Hinweise unter den Feldern ----------

   Je Feld eine reine Funktion: Wert hinein, Hinweis heraus, oder
   undefined, wenn alles passt. Ob und wann der Hinweis erscheint (nach
   dem Verlassen des Feldes, nach dem Absenden), entscheidet das Formular. */

export function hinweisName(wert: string): string | undefined {
  return wert.trim().length >= 2
    ? undefined
    : "Wie dürfen wir Sie ansprechen? Bitte mindestens zwei Buchstaben.";
}

/** Dieselbe Regel wie auf dem Server (app/api/anfrage/route.ts), damit dort nichts mehr scheitert, was hier durchging. */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function hinweisEmail(wert: string): string | undefined {
  const adresse = wert.trim();
  if (adresse === "") return "Bitte tragen Sie Ihre E-Mail-Adresse ein.";
  return EMAIL_RE.test(adresse)
    ? undefined
    : "Die Adresse sieht noch nicht vollständig aus, etwa name@betrieb.de.";
}

export function hinweisTelefon(wert: string): string | undefined {
  if (wert.trim() === "") return "Unter welcher Nummer erreichen wir Sie?";
  return telefonGueltig(wert) ? undefined : TELEFON_HINWEIS;
}

export function hinweisHaekchen(gesetzt: boolean): string | undefined {
  return gesetzt
    ? undefined
    : "Bitte noch das Häkchen setzen, damit wir Ihnen antworten dürfen.";
}

/**
 * Adresse der Website (Durchsicht), mit oder ohne https://. Jeder Teil
 * beginnt und endet mit Buchstabe oder Ziffer, am Ende steht eine Endung
 * aus mindestens zwei Buchstaben; „..de“ oder „test-.de“ fallen durch.
 * Umlaute sind erlaubt, es gibt Adressen wie müller-bäckerei.de.
 */
const HOST_RE =
  /^(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]{0,61}[\p{L}\p{N}])?\.)+\p{L}{2,}$/u;

export function hinweisWebsite(wert: string): string | undefined {
  const host = wert
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/[/?#].*$/, "");
  return HOST_RE.test(host)
    ? undefined
    : "Bitte tragen Sie die Adresse Ihrer Seite ein, etwa cafe-nordlicht.de.";
}

/** Die Zeile beim Absende-Knopf: was noch fehlt, in Formular-Reihenfolge. */
export function standZeile(offen: readonly string[]): string {
  return offen.length === 0
    ? "Alles da. Bereit zum Senden."
    : `Noch offen: ${offen.join(", ")}`;
}

/** Hinweis, wenn die eingegebene Web-Adresse nicht brauchbar ist. */
export const ADRESSE_HINWEIS =
  "Bitte tragen Sie die Adresse Ihrer Seite ein, etwa cafe-nordlicht.de.";

/**
 * Ist das eine Web-Adresse, die sich aufrufen lässt? Nur echte
 * Namensteile und eine Endung aus mindestens zwei Buchstaben, damit
 * „..de“ oder „test-.de“ nicht erst der Server abweist.
 */
export function adresseOk(wert: string | undefined): boolean {
  const host = (wert ?? "")
    .trim()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "")
    .toLowerCase();
  return (
    host.length > 3 &&
    /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/.test(host)
  );
}

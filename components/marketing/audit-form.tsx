"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TELEFON_ANZEIGE, TELEFON_HREF } from "@/lib/erreichbarkeit";
import {
  hinweisEmail,
  hinweisHaekchen,
  hinweisName,
  hinweisTelefon,
  hinweisWebsite,
  standZeile,
  TELEFON_PLATZHALTER,
} from "@/lib/kontakt-pflicht";
import { submitLead } from "@/lib/submit-lead";
import { track } from "@/lib/track";

import { useInsBild } from "./ins-bild";
import f from "./inquiry-form.module.css";

/**
 * AuditForm — eigene, schlanke Form für die kostenlose Durchsicht (/audit).
 *
 * Fünf Felder: URL, Name, E-Mail, Telefon (Pflicht), Hinweis
 * (optional) + Consent. Bewusst kürzer als das Haupt-
 * Anfrageformular, weil hier nur ein einzelner Mehrwert versprochen
 * wird (Durchsicht, meist in zwei Werktagen), nicht ein ganzes Projekt.
 *
 * Fehlt beim Absenden etwas, sagt das Formular es, genau wie auf
 * /anfrage: Hinweise unter den offenen Feldern, Sprung ins erste davon
 * und die Zeile „Noch offen: …“ beim Knopf. Regeln und Wortlaut stehen
 * in lib/kontakt-pflicht.ts.
 *
 * Versand über /api/anfrage (siehe lib/lead-mail.ts), eigener
 * Betreff „Audit-Anfrage …" zum Filtern im Postfach.
 */

type FormData = {
  websiteUrl: string;
  name: string;
  email: string;
  phone: string;
  note: string;
  consent: boolean;
  /** Honeypot — bots fill it, humans don't. */
  honeypot: string;
};

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

type PflichtFeld =
  | "audit-url"
  | "audit-name"
  | "audit-email"
  | "audit-phone"
  | "audit-consent";

const FIELD =
  "mt-2.5 h-12 rounded-[12px] text-[16px] shadow-none aria-invalid:border-[#c4302b]";
const LABEL = "text-foreground text-[15px] font-semibold";

export function AuditForm() {
  const [data, setData] = useState<FormData>({
    websiteUrl: "",
    name: "",
    email: "",
    phone: "",
    note: "",
    consent: false,
    honeypot: "",
  });
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const dankeKarte = useInsBild<HTMLDivElement>(status.kind === "success");

  // Hinweise erst zeigen, wenn ein Feld verlassen wurde oder jemand
  // absenden wollte, nicht schon beim ersten Tippen.
  const [beruehrt, setBeruehrt] = useState<
    Partial<Record<PflichtFeld, boolean>>
  >({});
  const [versucht, setVersucht] = useState(false);

  // Was noch fehlt, in Formular-Reihenfolge.
  const pruefung: { feld: PflichtFeld; label: string; hinweis?: string }[] = [
    {
      feld: "audit-url",
      label: "Website",
      hinweis: hinweisWebsite(data.websiteUrl),
    },
    { feld: "audit-name", label: "Name", hinweis: hinweisName(data.name) },
    { feld: "audit-email", label: "E-Mail", hinweis: hinweisEmail(data.email) },
    {
      feld: "audit-phone",
      label: "Telefon",
      hinweis: hinweisTelefon(data.phone),
    },
    {
      feld: "audit-consent",
      label: "Häkchen",
      hinweis: hinweisHaekchen(data.consent),
    },
  ];
  const fehlt = pruefung.filter((x) => x.hinweis);

  const hinweis = (feld: PflichtFeld) =>
    versucht || beruehrt[feld]
      ? fehlt.find((x) => x.feld === feld)?.hinweis
      : undefined;
  const verlassen = (feld: PflichtFeld, wert: string) => {
    if (wert.trim() !== "") setBeruehrt((b) => ({ ...b, [feld]: true }));
  };

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    // Doppel-Submit-Schutz analog zu InquiryForm.
    if (status.kind === "submitting" || status.kind === "success") return;
    if (fehlt.length > 0) {
      setVersucht(true);
      document.getElementById(fehlt[0].feld)?.focus();
      return;
    }

    setStatus({ kind: "submitting" });

    const url = data.websiteUrl.trim();
    const cleanedUrl = /^https?:\/\//i.test(url) ? url : `https://${url}`;

    const result = await submitLead({
      kind: "audit",
      subject: `Audit-Anfrage von ${data.name} für ${cleanedUrl}`,
      replyTo: data.email,
      hp: data.honeypot,
      fields: [
        ["Audit-URL", cleanedUrl],
        ["Name", data.name],
        ["E-Mail", data.email],
        ["Telefon", data.phone],
        ["Hinweis", data.note],
      ],
    });

    if (result.ok) {
      setStatus({ kind: "success" });
      track("Audit");
    } else {
      setStatus({ kind: "error", message: result.error });
    }
  }

  if (status.kind === "success") {
    return (
      <div
        ref={dankeKarte}
        tabIndex={-1}
        role="status"
        className="bg-card rounded-[18px] outline-none lg:rounded-[28px]"
      >
        <div className="flex items-start gap-4 p-6 sm:p-8">
          <span
            aria-hidden="true"
            className="bg-ink-petrol text-background inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
          >
            <Check className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="serif text-foreground text-[1.6rem] leading-[1.1] tracking-[-0.02em] text-balance sm:text-[2rem]">
              Die Adresse ist bei uns angekommen.
            </p>
            <p className="text-muted-foreground mt-4 max-w-xl text-[15px] leading-relaxed text-pretty">
              Meist innerhalb von zwei Werktagen bekommen Sie von uns drei bis
              fünf Punkte: was an Ihrer Seite funktioniert und was wir zuerst
              ändern würden. Wann wir erreichbar sind, steht unter{" "}
              <Link
                href="/erreichbarkeit"
                className="text-foreground underline underline-offset-4"
              >
                Erreichbarkeit
              </Link>
              .
            </p>
            <a href={TELEFON_HREF} className={f.eilt}>
              Wenn es eilt: <span>{TELEFON_ANZEIGE}</span>
            </a>
          </div>
        </div>
        <div className="border-border border-t px-6 py-6 sm:px-8">
          <p className="text-foreground/85 max-w-xl text-[14.5px] leading-relaxed text-pretty">
            Wenn Sie vorher sprechen möchten, buchen Sie ein Erstgespräch. Wie
            unsere Preise zustande kommen, steht auf der Honorar-Seite.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/termin" className="btn-signal h-12 text-[15px]">
              Termin wählen
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/honorar"
              className="text-foreground text-[15px] font-semibold underline-offset-4 hover:underline"
            >
              Honorar lesen
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const hUrl = hinweis("audit-url");
  const hName = hinweis("audit-name");
  const hEmail = hinweis("audit-email");
  const hPhone = hinweis("audit-phone");
  const hConsent = hinweis("audit-consent");

  return (
    <form
      onSubmit={submit}
      noValidate
      className="bg-card rounded-[18px] lg:rounded-[28px]"
    >
      <div className="space-y-6 p-5 sm:p-8">
        <div>
          <Label htmlFor="audit-url" className={LABEL}>
            Ihre Website
          </Label>
          <Input
            id="audit-url"
            type="text"
            inputMode="url"
            autoComplete="url"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="z. B. cafe-nordlicht.de"
            value={data.websiteUrl}
            onChange={(e) => setData({ ...data, websiteUrl: e.target.value })}
            onBlur={(e) => verlassen("audit-url", e.target.value)}
            aria-invalid={hUrl ? true : undefined}
            aria-describedby={
              hUrl ? "audit-url-hinweis audit-url-hilfe" : "audit-url-hilfe"
            }
            className={FIELD}
            required
          />
          {hUrl ? (
            <p id="audit-url-hinweis" className={f.fehler}>
              {hUrl}
            </p>
          ) : null}
          <p
            id="audit-url-hilfe"
            className="text-muted-foreground mt-2 text-[13px]"
          >
            Mit oder ohne https://, beides geht.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 sm:gap-5">
          <div className="min-w-0">
            <Label htmlFor="audit-name" className={LABEL}>
              Ihr Name
            </Label>
            <Input
              id="audit-name"
              type="text"
              autoComplete="name"
              placeholder="Vor- und Nachname"
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              onBlur={(e) => verlassen("audit-name", e.target.value)}
              aria-invalid={hName ? true : undefined}
              aria-describedby={hName ? "audit-name-hinweis" : undefined}
              className={FIELD}
              required
            />
            {hName ? (
              <p id="audit-name-hinweis" className={f.fehler}>
                {hName}
              </p>
            ) : null}
          </div>
          <div className="min-w-0">
            <Label htmlFor="audit-email" className={LABEL}>
              E-Mail
            </Label>
            <Input
              id="audit-email"
              type="email"
              autoComplete="email"
              placeholder="ihre@adresse.de"
              value={data.email}
              onChange={(e) => setData({ ...data, email: e.target.value })}
              onBlur={(e) => verlassen("audit-email", e.target.value)}
              aria-invalid={hEmail ? true : undefined}
              aria-describedby={hEmail ? "audit-email-hinweis" : undefined}
              className={FIELD}
              required
            />
            {hEmail ? (
              <p id="audit-email-hinweis" className={f.fehler}>
                {hEmail}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <Label htmlFor="audit-phone" className={LABEL}>
            Telefon
          </Label>
          <Input
            id="audit-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={TELEFON_PLATZHALTER}
            value={data.phone}
            onChange={(e) => setData({ ...data, phone: e.target.value })}
            onBlur={(e) => verlassen("audit-phone", e.target.value)}
            aria-invalid={hPhone ? true : undefined}
            aria-describedby={hPhone ? "audit-phone-hinweis" : undefined}
            className={FIELD}
            required
          />
          {hPhone ? (
            <p id="audit-phone-hinweis" className={f.fehler}>
              {hPhone}
            </p>
          ) : null}
        </div>

        <div>
          <Label htmlFor="audit-note" className={LABEL}>
            Worauf sollen wir achten?{" "}
            <span className="text-muted-foreground font-normal">
              (optional)
            </span>
          </Label>
          <Textarea
            id="audit-note"
            rows={3}
            placeholder="z. B. „Die Speisekarte ist veraltet“ oder „Am Handy fehlt die Telefonnummer“."
            value={data.note}
            onChange={(e) => setData({ ...data, note: e.target.value })}
            className="mt-2.5 rounded-[12px] text-[16px] shadow-none sm:text-[15px]"
          />
        </div>

        {/* Honeypot — visuell unsichtbar für Menschen, fängt Bots ab.
            Bewusst kein Name/Label mit „Website“, „URL“ o. Ä. — darauf
            springen Browser-Autofill und Passwortmanager an (gleich
            daneben steht das echte Feld „Ihre Website“), und ein echter
            Besucher würde unbemerkt als Bot aussortiert. */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="audit-hp">Bitte leer lassen</label>
          <input
            id="audit-hp"
            name="sitalo_hp_field"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={data.honeypot}
            onChange={(e) => setData({ ...data, honeypot: e.target.value })}
          />
        </div>

        <div>
          <label className="flex min-h-11 cursor-pointer items-start gap-3 text-[13.5px] leading-relaxed">
            <input
              id="audit-consent"
              type="checkbox"
              checked={data.consent}
              onChange={(e) => setData({ ...data, consent: e.target.checked })}
              aria-invalid={hConsent ? true : undefined}
              aria-describedby={hConsent ? "audit-consent-hinweis" : undefined}
              className={f.haken}
              required
            />
            <span className="text-foreground/80">
              Ich bin damit einverstanden, dass meine Angaben für die
              Bearbeitung der Anfrage zur Durchsicht gespeichert werden. Details
              in der{" "}
              <a
                href="/datenschutz"
                target="_blank"
                rel="noopener"
                className="text-foreground underline underline-offset-4"
              >
                Datenschutzerklärung
                <span className="sr-only"> (öffnet ein neues Fenster)</span>
              </a>
              .
            </span>
          </label>
          {hConsent ? (
            <p id="audit-consent-hinweis" className={f.fehler}>
              {hConsent}
            </p>
          ) : null}
        </div>

        {status.kind === "error" && (
          <Alert variant="destructive" className="rounded-[12px]">
            <AlertDescription>
              <p>{status.message}</p>
              <p className="mt-1">
                <a
                  href={TELEFON_HREF}
                  className="font-semibold underline underline-offset-4"
                >
                  Lieber anrufen: {TELEFON_ANZEIGE} ›
                </a>
              </p>
            </AlertDescription>
          </Alert>
        )}
      </div>

      {/* Am Handy untereinander, am Rechner steht der Knopf rechts neben
          den beiden Zeilen. */}
      <div className="border-border grid gap-3 border-t px-5 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-x-6 sm:gap-y-1 sm:px-8">
        <p className="text-muted-foreground text-[13.5px]">
          Kostenlos. Wir sehen uns Ihre Seite selbst an.
        </p>
        <button
          type="submit"
          disabled={status.kind === "submitting"}
          aria-describedby="audit-stand"
          className="btn-signal h-12 text-[15px] sm:col-start-2 sm:row-span-2 sm:row-start-1"
        >
          {status.kind === "submitting"
            ? "Wird gesendet…"
            : "Durchsicht anfordern"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <p id="audit-stand" className="notiz-mono" aria-live="polite">
          {standZeile(fehlt.map((x) => x.label))}
        </p>
      </div>
    </form>
  );
}

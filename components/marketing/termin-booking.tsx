"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Calendar, Check, Clock } from "lucide-react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  type DayCell,
  formatDateLong,
  isSlotTooSoon,
  nextWorkdays,
  SLOT_DURATION_MIN,
  SLOT_TIMES,
} from "@/lib/calendar-availability";
import { TELEFON_ANZEIGE, TELEFON_HREF } from "@/lib/erreichbarkeit";
import {
  hinweisEmail,
  hinweisHaekchen,
  hinweisName,
  hinweisTelefon,
  standZeile,
  TELEFON_PLATZHALTER,
} from "@/lib/kontakt-pflicht";
import { submitLead } from "@/lib/submit-lead";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";

import { useInsBild } from "./ins-bild";
import f from "./inquiry-form.module.css";

/**
 * Termin-Buchung mit Tages- und Slot-Picker.
 *
 * Drei-Schritt-Flow:
 *   1. Tag wählen (nächste 14 Werktage als Karten)
 *   2. Slot wählen (30-Min-Raster, 10–17 Uhr ohne Mittag)
 *   3. Kontakt + Notiz + Absenden
 *
 * Die Reihenfolge ist ein Vorschlag, keine Sperre: Wer zuerst seinen
 * Namen einträgt, darf das. Nur die Uhrzeiten warten auf den Tag. Fehlt
 * beim Absenden etwas, sagt das Formular es wie auf /anfrage: Hinweise
 * an den offenen Stellen, Sprung zur ersten und die Zeile „Noch offen: …“
 * beim Knopf. Regeln und Wortlaut stehen in lib/kontakt-pflicht.ts.
 *
 * Versand über /api/anfrage (siehe lib/lead-mail.ts), wie InquiryForm + AuditForm.
 * Eigenes `_subject: "Terminbuchung von X für Y"` damit beim
 * Auftraggeber sauber gefiltert werden kann.
 *
 * Bewusst keine Konflikt-Vermeidung — bei zwei Buchungen für den
 * gleichen Slot bestätigen wir manuell und schlagen alternativ vor.
 * Klein gehalten passt's für die Atelier-Kadenz.
 */

const FIELD = "mt-2 aria-invalid:border-[#c4302b]";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; slot: string; iso: string }
  | { kind: "error"; message: string };

/** Die Punkte des Formulars; die Namen sind zugleich die ids der Elemente. */
type Punkt =
  | "termin-tag"
  | "termin-uhrzeit"
  | "termin-name"
  | "termin-email"
  | "termin-phone"
  | "termin-consent";

/**
 * Springt zu einem offenen Punkt. Ein Schritt mit Knöpfen (Tag, Uhrzeit)
 * kommt mit seiner Überschrift ins Bild, und der Fokus geht auf den
 * ersten wählbaren Knopf; sonst geht der Fokus direkt ins Feld.
 */
function springeZu(punkt: Punkt) {
  const ziel = document.getElementById(punkt);
  if (ziel instanceof HTMLFieldSetElement) {
    ziel.querySelector<HTMLButtonElement>("button:not(:disabled)")?.focus();
    ziel.scrollIntoView({ block: "start" });
  } else {
    ziel?.focus();
  }
}

export function TerminBooking() {
  const [days, setDays] = useState<DayCell[]>(() => nextWorkdays(14));
  // Das vorgerenderte HTML kann bis zu eine Stunde alt sein (ISR).
  // Nach dem Mount mit der Uhr des Besuchers neu rechnen — als echtes
  // Re-Render, weil React abweichende Attribute beim Hydrieren nicht
  // nachzieht.
  useEffect(() => {
    setDays(nextWorkdays(14));
  }, []);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const selectedDay = days.find((d) => d.iso === selectedDate);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const dankeKarte = useInsBild<HTMLDivElement>(status.kind === "success");

  // Hinweise erst zeigen, wenn ein Feld verlassen wurde oder jemand
  // absenden wollte, nicht schon beim ersten Tippen.
  const [beruehrt, setBeruehrt] = useState<Partial<Record<Punkt, boolean>>>({});
  const [versucht, setVersucht] = useState(false);

  // Wer die Seite lange offen hat, dem kann der heutige Tag oder die
  // gewählte Uhrzeit inzwischen zu knapp geworden sein; beides zählt dann
  // wieder als offen.
  const tagOk =
    selectedDay !== undefined &&
    !selectedDay.isBlocked &&
    SLOT_TIMES.some((slot) => !isSlotTooSoon(selectedDay, slot));
  const uhrzeitOk =
    tagOk && selectedSlot !== null && !isSlotTooSoon(selectedDay, selectedSlot);

  // Was noch fehlt, in Formular-Reihenfolge.
  const pruefung: { feld: Punkt; label: string; hinweis?: string }[] = [
    {
      feld: "termin-tag",
      label: "Tag",
      hinweis: tagOk ? undefined : "Bitte wählen Sie oben einen Tag.",
    },
    {
      feld: "termin-uhrzeit",
      label: "Uhrzeit",
      hinweis: uhrzeitOk ? undefined : "Bitte wählen Sie eine Uhrzeit.",
    },
    { feld: "termin-name", label: "Name", hinweis: hinweisName(name) },
    { feld: "termin-email", label: "E-Mail", hinweis: hinweisEmail(email) },
    { feld: "termin-phone", label: "Telefon", hinweis: hinweisTelefon(phone) },
    { feld: "termin-consent", label: "Häkchen", hinweis: hinweisHaekchen(consent) },
  ];
  const fehlt = pruefung.filter((x) => x.hinweis);

  const hinweis = (feld: Punkt) =>
    versucht || beruehrt[feld] ? fehlt.find((x) => x.feld === feld)?.hinweis : undefined;
  const verlassen = (feld: Punkt, wert: string) => {
    if (wert.trim() !== "") setBeruehrt((b) => ({ ...b, [feld]: true }));
  };

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    // Doppel-Submit-Schutz.
    if (status.kind === "submitting" || status.kind === "success") return;
    if (fehlt.length > 0 || !selectedDate || !selectedSlot) {
      setVersucht(true);
      if (fehlt[0]) springeZu(fehlt[0].feld);
      return;
    }

    setStatus({ kind: "submitting" });

    const slotDescription = `${formatDateLong(selectedDate)} um ${selectedSlot} Uhr (${SLOT_DURATION_MIN} Min)`;

    const result = await submitLead({
      kind: "termin",
      subject: `Terminbuchung von ${name} — ${selectedDate} ${selectedSlot}`,
      replyTo: email,
      hp: honeypot,
      fields: [
        ["Wunsch-Slot", slotDescription],
        ["Name", name],
        ["E-Mail", email],
        ["Telefon", phone],
        ["Notiz", note],
      ],
    });

    if (result.ok) {
      setStatus({ kind: "success", slot: selectedSlot, iso: selectedDate });
      track("Termin");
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
        className="border-border/60 bg-card/60 ring-foreground/5 rounded-2xl border p-8 text-center ring-1 outline-none"
      >
        <span
          aria-hidden="true"
          className="bg-gold/15 text-foreground mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full"
        >
          <Check className="h-5 w-5" />
        </span>
        <p className="serif text-foreground mt-5 text-balance text-2xl leading-snug tracking-[-0.01em]">
          Notiert.
        </p>
        <p className="text-muted-foreground mx-auto mt-3 max-w-md text-pretty text-[14.5px] leading-relaxed">
          {formatDateLong(status.iso)} um {status.slot} Uhr. Sie hören meist
          am selben Werktag von uns. Was abends oder am Wochenende kommt,
          bestätigen wir am nächsten Werktag. Falls der Termin schon
          vergeben sein sollte, schlagen wir Ihnen zwei andere vor.
        </p>
        <a href={TELEFON_HREF} className={f.eilt}>
          Wenn es eilt: <span>{TELEFON_ANZEIGE}</span>
        </a>
        <p className="text-muted-foreground mt-4 text-[13px]">
          Wir bestätigen jeden Termin persönlich.
        </p>
      </div>
    );
  }

  const hTag = hinweis("termin-tag");
  // Ohne Tag lässt sich keine Uhrzeit wählen; dann genügt der Satz über
  // den Uhrzeiten, der Hinweis darunter kommt, sobald ein Tag gewählt ist.
  const hUhrzeit = tagOk ? hinweis("termin-uhrzeit") : undefined;
  const hName = hinweis("termin-name");
  const hEmail = hinweis("termin-email");
  const hPhone = hinweis("termin-phone");
  const hConsent = hinweis("termin-consent");

  return (
    <form
      onSubmit={submit}
      noValidate
      className="border-border/60 bg-card/60 ring-foreground/5 space-y-8 rounded-2xl border p-6 ring-1 sm:p-8"
    >
      <fieldset
        id="termin-tag"
        aria-describedby={hTag ? "termin-tag-hinweis" : undefined}
        className="min-w-0"
      >
        <legend className="text-muted-foreground flex items-center gap-2 text-[13px]">
          <Calendar className="h-3 w-3" aria-hidden="true" />
          Schritt 1 — Tag
        </legend>
        <p className="text-foreground mt-2 text-[15px]">
          Welcher Werktag passt Ihnen?
        </p>
        <div className="mt-4 -mx-2 flex gap-2 overflow-x-auto px-2 pb-2 sm:flex-wrap sm:overflow-visible">
          {days.map((d) => (
            <DayButton
              key={d.iso}
              day={d}
              selected={selectedDate === d.iso}
              onClick={() => {
                setSelectedDate(d.iso);
                setSelectedSlot(null);
              }}
            />
          ))}
        </div>
        {hTag ? (
          <p id="termin-tag-hinweis" className={f.fehler}>
            {hTag}
          </p>
        ) : null}
      </fieldset>

      <fieldset
        id="termin-uhrzeit"
        aria-describedby={
          hUhrzeit ? "termin-uhrzeit-frage termin-uhrzeit-hinweis" : "termin-uhrzeit-frage"
        }
        className="min-w-0"
      >
        <legend className="text-muted-foreground flex items-center gap-2 text-[13px]">
          <Clock className="h-3 w-3" aria-hidden="true" />
          Schritt 2 — Uhrzeit
        </legend>
        <p id="termin-uhrzeit-frage" className="text-foreground mt-2 text-[15px]">
          {selectedDate
            ? `Welche Uhrzeit am ${formatDateLong(selectedDate)}?`
            : "Bitte zuerst oben einen Tag wählen."}
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
          {SLOT_TIMES.map((slot) => {
            const tooSoon = selectedDay ? isSlotTooSoon(selectedDay, slot) : false;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedSlot(slot)}
                disabled={!selectedDay || tooSoon}
                aria-pressed={selectedSlot === slot}
                className={cn(
                  "h-11 rounded-full border text-[14px] font-medium tracking-tight transition-all",
                  selectedSlot === slot
                    ? "border-foreground bg-foreground text-background"
                    : "border-border/70 text-foreground/85 hover:border-foreground/40",
                  (!selectedDay || tooSoon) && "opacity-40 hover:border-border/70",
                  tooSoon && "border-dashed",
                )}
              >
                {slot}
              </button>
            );
          })}
        </div>
        {hUhrzeit ? (
          <p id="termin-uhrzeit-hinweis" className={f.fehler}>
            {hUhrzeit}
          </p>
        ) : null}
      </fieldset>

      <fieldset className="min-w-0">
        <legend className="text-muted-foreground flex items-center gap-2 text-[13px]">
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
          Schritt 3 — Sie
        </legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="termin-name" className="text-foreground text-sm">
              Ihr Name
            </Label>
            <Input
              id="termin-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={(e) => verlassen("termin-name", e.target.value)}
              aria-invalid={hName ? true : undefined}
              aria-describedby={hName ? "termin-name-hinweis" : undefined}
              className={FIELD}
              required
            />
            {hName ? (
              <p id="termin-name-hinweis" className={f.fehler}>
                {hName}
              </p>
            ) : null}
          </div>
          <div>
            <Label htmlFor="termin-email" className="text-foreground text-sm">
              E-Mail
            </Label>
            <Input
              id="termin-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={(e) => verlassen("termin-email", e.target.value)}
              aria-invalid={hEmail ? true : undefined}
              aria-describedby={hEmail ? "termin-email-hinweis" : undefined}
              className={FIELD}
              required
            />
            {hEmail ? (
              <p id="termin-email-hinweis" className={f.fehler}>
                {hEmail}
              </p>
            ) : null}
          </div>
        </div>
        <div className="mt-4">
          <Label htmlFor="termin-phone" className="text-foreground text-sm">
            Telefon
          </Label>
          <Input
            id="termin-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={TELEFON_PLATZHALTER}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={(e) => verlassen("termin-phone", e.target.value)}
            aria-invalid={hPhone ? true : undefined}
            aria-describedby={hPhone ? "termin-phone-hinweis" : undefined}
            className={FIELD}
            required
          />
          {hPhone ? (
            <p id="termin-phone-hinweis" className={f.fehler}>
              {hPhone}
            </p>
          ) : null}
        </div>
        <div className="mt-4">
          <Label htmlFor="termin-note" className="text-foreground text-sm">
            Worum soll's gehen? (optional)
          </Label>
          <Textarea
            id="termin-note"
            rows={3}
            placeholder="z. B. Erstgespräch, Durchsicht besprechen, Wartung übernehmen."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="mt-2"
          />
        </div>

        {/* Honeypot. Bewusst kein Name/Label mit „Website“, „URL“ o. Ä. —
            darauf springen Browser-Autofill und Passwortmanager an, und
            ein echter Besucher würde unbemerkt als Bot aussortiert. */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="termin-hp">Bitte leer lassen</label>
          <input
            id="termin-hp"
            name="sitalo_hp_field"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <label className="mt-5 flex min-h-11 cursor-pointer items-start gap-3 text-[13.5px] leading-relaxed">
          <input
            id="termin-consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={hConsent ? true : undefined}
            aria-describedby={hConsent ? "termin-consent-hinweis" : undefined}
            className={f.haken}
            required
          />
          <span className="text-foreground/80">
            Ich bin damit einverstanden, dass meine Angaben für die
            Terminbestätigung gespeichert werden. Details in der{" "}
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
          <p id="termin-consent-hinweis" className={f.fehler}>
            {hConsent}
          </p>
        ) : null}
      </fieldset>

      {status.kind === "error" && (
        <Alert variant="destructive">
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

      {/* Am Handy untereinander, am Rechner links der Stand, rechts Knopf
          und Zusage. */}
      <div className="border-border/40 flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="order-last min-w-0 space-y-2 sm:order-none sm:pt-3.5">
          {uhrzeitOk && selectedDate ? (
            <p className="text-muted-foreground text-[12.5px]">
              Gewählt:{" "}
              <span className="text-foreground font-medium">
                {formatDateLong(selectedDate)} · {selectedSlot} Uhr
              </span>
            </p>
          ) : null}
          <p id="termin-stand" className="notiz-mono" aria-live="polite">
            {standZeile(fehlt.map((x) => x.label))}
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:items-end">
          <Button
            type="submit"
            disabled={status.kind === "submitting"}
            aria-describedby="termin-stand"
            className="bg-foreground text-background hover:bg-foreground/90 group h-12 rounded-full px-6 text-[15px] font-medium tracking-tight"
          >
            {status.kind === "submitting" ? "Wird gesendet…" : "Termin anfragen"}
            <ArrowRight
              className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Button>
          <p className="text-muted-foreground text-[13px]">
            Kostenlos. Wir bestätigen den Termin persönlich.
          </p>
        </div>
      </div>
    </form>
  );
}

function DayButton({
  day,
  selected,
  onClick,
}: {
  day: DayCell;
  selected: boolean;
  onClick: () => void;
}) {
  const disabled = day.isBlocked;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
      title={day.blockedReason}
      aria-label={
        day.blockedReason
          ? `${day.weekday} ${day.day}. ${day.month} — ${day.blockedReason}`
          : undefined
      }
      className={cn(
        "relative inline-flex h-20 w-16 shrink-0 flex-col items-center justify-center gap-0.5 rounded-2xl border transition-all sm:h-24 sm:w-20",
        selected
          ? "border-foreground bg-foreground text-background"
          : "border-border/70 text-foreground/85 hover:border-foreground/40",
        disabled && "border-dashed opacity-40",
      )}
    >
      <span
        className={cn(
          "text-[13px]",
          selected ? "text-background/65" : "text-muted-foreground",
        )}
      >
        {day.weekday}
      </span>
      <span className="text-xl font-semibold tracking-tight sm:text-2xl">
        {day.day}
      </span>
      <span
        className={cn(
          "text-[13px]",
          selected ? "text-background/65" : "text-muted-foreground",
        )}
      >
        {day.month}
      </span>
      {day.isToday && !selected && (
        <span
          aria-hidden="true"
          className="bg-gold absolute right-2 top-2 inline-block h-1.5 w-1.5 rounded-full"
        />
      )}
    </button>
  );
}

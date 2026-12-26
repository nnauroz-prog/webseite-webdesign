import type { CSSProperties } from "react";
import Link from "next/link";

import { HamburgZeile } from "@/components/marketing/hafen/hamburg-zeile";
import { TELEFON_ANZEIGE, TELEFON_HREF } from "@/lib/erreichbarkeit";
import { PAKETE } from "@/lib/pakete-data";

import { KranBanner } from "./kran-banner";
import s from "./laden.module.css";

const BOTSCHAFT = ["Wir", "bauen", "Websites", "für", "Betriebe."];

/** Einstiegspreise, „Ab 599 €“ (Satzanfang) und „ab 59 €“. */
const AB_EINMALIG = PAKETE[0].setup.replace(/^ab/, "Ab");
const AB_MONATLICH = PAKETE[0].monthly.replace(/\s*\/\s*Monat$/, "");

/**
 * Kopf der Startseite in der Kran-Karte (KranBanner). Die H1 trägt den
 * Suchbegriff (für Google) als kleine Mono-Kennzeile mit orangem Punkt,
 * der große Satz darunter ist die Botschaft (für Menschen); seine Wörter
 * steigen einzeln aus einer Maske (nur CSS, nur ohne reduzierte
 * Bewegung). Danach der Absatz: was der Betrieb beisteuert, was wir
 * daraus machen und was es kostet, einmalig und im Monat, damit niemand
 * dafür scrollen muss. Drei Marken mit den Zusagen (die dritte führt über
 * „Hamburg“ zu den Standorten), genau eine Pille, die Telefonnummer als
 * Mono-Textlink und der Gruß nach Tageszeit.
 */
export function LadenKopf() {
  return (
    <KranBanner>
      <h1 id="start-titel" className={`kennzeile-mono ${s.kennzeile}`}>
        <span className={s.kennzeileText}>
          <span className="whitespace-nowrap">Website erstellen lassen ·</span>{" "}
          <span className="whitespace-nowrap">Webdesign aus Hamburg</span>
        </span>
      </h1>
      <p className={s.botschaft}>
        {BOTSCHAFT.map((w, i) => (
          <span key={w}>
            <span
              className={
                i === BOTSCHAFT.length - 1 ? `${s.wort} ${s.wortMarke}` : s.wort
              }
            >
              <span className={s.wortIn} style={{ "--i": i } as CSSProperties}>
                {w}
              </span>
              {/* Markerstrich: zieht sich unter das letzte Wort, sobald es steht. */}
              {i === BOTSCHAFT.length - 1 ? (
                <svg
                  className={s.strich}
                  viewBox="0 0 200 14"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M3 9C38 3 78 3 112 6s58 4 85 -2"
                    pathLength={1}
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              ) : null}
            </span>
            {i < BOTSCHAFT.length - 1 ? " " : null}
          </span>
        ))}
      </p>
      <p className={s.absatz}>
        Sie schicken Stichpunkte und Handyfotos, wir schreiben die Texte und
        bauen Ihre Website. {AB_EINMALIG}, dazu {AB_MONATLICH} im Monat.
      </p>
      {/* Die Zusagen als kleine Marken statt als Fließtext. */}
      <ul role="list" className={s.fakten}>
        <li style={{ "--i": 0 } as CSSProperties}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M4 12.5 12.5 4H20v7.5L11.5 20z" />
            <circle cx="16" cy="8" r="1.4" />
          </svg>
          Festpreis vor dem Start
        </li>
        <li style={{ "--i": 1 } as CSSProperties}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          Erst ansehen per Test-Link
        </li>
        <li style={{ "--i": 2 } as CSSProperties}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.500 5.500a2 2 0 0 1 2-2z" />
          </svg>
          {/* Ein Kind für den Flex-Behälter, sonst ginge das Leerzeichen
              vor dem Link verloren. */}
          <span>
            Ein Ansprechpartner in{" "}
            <Link href="/standorte" className={s.faktLink}>
              Hamburg
            </Link>
          </span>
        </li>
      </ul>
      <div className={s.aktionen}>
        <Link href="/anfrage" className="btn-signal">
          Anfrage schreiben
        </Link>
        <a href={TELEFON_HREF} className={s.telLink}>
          <span className={s.telLabel}>oder anrufen</span>
          <span className={s.telNummer}>{TELEFON_ANZEIGE}</span>
        </a>
      </div>
      <HamburgZeile className={`notiz-mono ${s.gruss}`} />
    </KranBanner>
  );
}

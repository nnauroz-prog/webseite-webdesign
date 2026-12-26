"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { TELEFON_ANZEIGE, TELEFON_HREF } from "@/lib/erreichbarkeit";

/**
 * Feste CTA-Leiste am unteren Rand auf dem Handy (md:hidden).
 *
 * Sichtbarkeit über zwei IntersectionObserver statt über Scroll-Prozente:
 * - Sie erscheint, sobald der erste Abschnitt in <main> (der Kopf) ganz
 *   aus dem Bild ist; der Kopf bleibt frei.
 * - Sie geht, sobald #kontakt oder der Fuß den unteren Bildrand
 *   berühren (dort gibt es eigene Wege zur Anfrage).
 * Kein setState pro Scroll-Ereignis. Gestalt: Leiste aus Milchglas
 * (Glas, .cta-leiste in app/apple.css) mit Haarlinie oben, links der
 * Einstiegspreis, rechts ein runder Hörer zum Anrufen (neutral, damit
 * die Pille der einzige orange Knopf bleibt) und die Pille. Unter 360 px
 * Breite entfällt der Preis, nicht der Hörer: Der Preis steht auch auf
 * der Seite. Bewegung nur über transform (app/globals.css, .cta-leiste),
 * bei reduzierter Bewegung nur eine kurze Blende.
 *
 * Auf /website-ueberarbeiten führt die Pille zur kostenlosen Durchsicht
 * (/audit) statt zur Anfrage: Dort geht es zuerst um die alte Seite.
 *
 * Versteckt auf /anfrage, /audit und /termin (dort steht das eigene
 * Formular), /impressum, /datenschutz, im Admin und auf den Angeboten
 * für Kunden (/angebot/<token>).
 *
 * Beachtet env(safe-area-inset-bottom) für iPhones mit Home-Indicator.
 */
/** festpreis: Einstiegspreis aus lib/pakete-data.ts („ab 599 €"), vom
 *  Layout auf dem Server übergeben, damit die Paketdaten nicht ins
 *  Client-Bundle wandern. */
export function MobileCtaBar({ festpreis }: { festpreis: string }) {
  const pathname = usePathname();
  const [kopfWeg, setKopfWeg] = useState(false);
  const [amEnde, setAmEnde] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const kopf =
      document.querySelector("#main section") ??
      document.querySelector("main > *");
    // Der Seitenfuß ist der letzte <footer> (Artikel haben eigene).
    const fuesse = document.querySelectorAll("footer");
    const enden = [
      document.getElementById("kontakt"),
      fuesse[fuesse.length - 1],
    ].filter((e): e is HTMLElement => !!e);

    const ioKopf = new IntersectionObserver(([e]) => {
      setKopfWeg(!e.isIntersecting && e.boundingClientRect.top < 0);
    });
    if (kopf) ioKopf.observe(kopf);
    else setKopfWeg(true);

    const imBild = new Set<Element>();
    const ioEnde = new IntersectionObserver(
      (eintraege) => {
        for (const e of eintraege) {
          if (e.isIntersecting) imBild.add(e.target);
          else imBild.delete(e.target);
        }
        setAmEnde(imBild.size > 0);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    enden.forEach((e) => ioEnde.observe(e));

    return () => {
      ioKopf.disconnect();
      ioEnde.disconnect();
    };
  }, [pathname]);

  if (
    pathname?.startsWith("/anfrage") ||
    pathname?.startsWith("/audit") ||
    pathname?.startsWith("/termin") ||
    pathname?.startsWith("/impressum") ||
    pathname?.startsWith("/datenschutz") ||
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/angebot/") ||
    // Pakete: Dort trägt die klebende Produktleiste die Pille; zwei
    // Glasleisten am iPhone wären zu viel. Auf der Startseite erscheint
    // die Leiste erst, wenn der Kopf mit seiner Pille aus dem Bild ist.
    pathname === "/pakete"
  ) {
    return null;
  }

  const visible = kopfWeg && !amEnde;
  const ziel =
    pathname === "/website-ueberarbeiten"
      ? { href: "/audit", label: "Seite prüfen lassen" }
      : { href: "/anfrage", label: "Anfrage schreiben" };

  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      data-sichtbar={visible}
      className={`cta-leiste fixed inset-x-0 bottom-0 z-40 md:hidden print:hidden ${
        visible ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <div
        className="mx-auto flex max-w-md items-center justify-between gap-3 px-5 pt-2.5 max-[375px]:px-4"
        style={{ paddingBottom: "max(env(safe-area-inset-bottom, 0px), 10px)" }}
      >
        <p className="leading-tight whitespace-nowrap max-[360px]:hidden">
          <span className="text-muted-foreground block text-[12px] leading-[1.33]">
            Festpreis
          </span>
          <span className="block text-[17px] font-semibold tracking-[-0.022em]">
            {/* Auf den Paketseiten steht der Preis im Kopf. Kurz halten: neben
                Hörer und Pille bleiben bei 360 px nur rund 80 px. */}
            {pathname?.startsWith("/pakete/") ? "vorab" : festpreis}
          </span>
        </p>
        <div className="flex items-center gap-2 max-[360px]:w-full">
          <a
            href={TELEFON_HREF}
            aria-label={`Anrufen: ${TELEFON_ANZEIGE}`}
            className="cta-hoerer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" />
            </svg>
          </a>
          <Link
            href={ziel.href}
            className="btn-signal max-[375px]:px-[18px] max-[360px]:flex-1"
          >
            {ziel.label}
          </Link>
        </div>
      </div>
    </div>
  );
}

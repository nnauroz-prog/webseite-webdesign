"use client";

import { useEffect, useRef } from "react";

/**
 * Holt die Danke-Karte eines Formulars nach dem Absenden ins Bild.
 *
 * Die Karte ist viel kürzer als das Formular, das sie ersetzt. Ohne
 * Nachhelfen bleibt die Seite an der alten Scrollstelle stehen, man sieht
 * nur noch Kleingedrucktes und den Fuß und weiß nicht, ob es geklappt hat.
 *
 * Der Fokus geht mit (die Karte braucht tabIndex={-1}), damit auch
 * Vorleseprogramme bei der Bestätigung weitermachen. Gesprungen wird
 * sofort, nicht weich: Ein langer Weg nach oben sähe wie ein Fehler aus.
 * Den Abstand zur klebenden Leiste regelt scroll-padding-top (globals.css).
 */
export function useInsBild<T extends HTMLElement>(da: boolean) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (!da || !ref.current) return;
    ref.current.focus({ preventScroll: true });
    ref.current.scrollIntoView({ block: "start", behavior: "instant" });
  }, [da]);
  return ref;
}

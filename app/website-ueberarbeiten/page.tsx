import type { Metadata } from "next";
import Link from "next/link";

import { MehrLink } from "@/components/marketing/apple";
import { VorherNachher } from "@/components/marketing/hafen/vorher-nachher";
import {
  Abschnitt,
  BildKachel,
  BildRaster,
  KontaktKarte,
  SeitenKopf,
  UnterseiteMain,
  unterseiteStil as u,
} from "@/components/marketing/laden/unterseite";
import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { MarketingHeader } from "@/components/marketing/marketing-header";
import { Produktleiste } from "@/components/marketing/produktleiste";
import { PAKETE, UEBERNAHME_SATZ, WARTUNG_PREISE } from "@/lib/pakete-data";
import { ogFor } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const [STARTER, BUSINESS] = PAKETE;
const ANFRAGE = "/anfrage?vorhaben=Bestehende+Website+%C3%BCberarbeiten";

export const metadata: Metadata = {
  title: `Website überarbeiten lassen: Festpreis ${STARTER.setup}`,
  description:
    "Alte Website modernisieren lassen: Wir sagen Ihnen kostenlos, ob sich Pflege, Umbau oder Neubau lohnt. Ihre Domain bleibt, alte Adressen leiten wir um.",
  alternates: { canonical: "/website-ueberarbeiten" },
  openGraph: ogFor("/website-ueberarbeiten"),
};

/**
 * `/website-ueberarbeiten` — für Betriebe, die schon eine Website haben
 * („Website überarbeiten lassen", „Homepage modernisieren", „Relaunch").
 *
 * Abgrenzung: /wartung pflegt eine Seite, die bleiben soll; /audit ist das
 * Formular der kostenlosen Durchsicht; /website-erstellen-lassen richtet
 * sich an Betriebe ohne Seite. Diese Seite hilft bei der Entscheidung
 * dazwischen und führt zur Durchsicht.
 *
 * Alle Zusagen stehen schon an anderer Stelle der Website (Umzug, 301,
 * Übernahme, Durchsicht). Preise nur aus lib/pakete-data.ts.
 */

const WEGE = [
  {
    titel: "Pflegen",
    zeile:
      "Die Seite gefällt Ihnen, nur kümmert sich niemand mehr darum. Wir übernehmen Hosting und Updates.",
    preis: `ab ${WARTUNG_PREISE.basis} im Monat`,
    href: "/wartung",
    mehr: "Wartung ansehen",
  },
  {
    titel: "Umbauen",
    zeile:
      "Das Gerüst ist in Ordnung, aber Texte, Fotos oder das Formular passen nicht mehr. Wir ändern nur, was nötig ist.",
    preis: "Preis nach der Durchsicht",
    href: "/audit",
    mehr: "Durchsicht anfordern",
  },
  {
    titel: "Neu bauen",
    zeile:
      "Am Handy kaum lesbar, langsam oder im Baukasten gefangen: Dann ist ein Neubau oft der kürzere Weg.",
    preis: `Festpreis ${STARTER.setup}`,
    href: "/pakete",
    mehr: "Pakete ansehen",
  },
];

/** Fünf Punkte zum Selbstprüfen, ohne Vorwissen und ohne Werkzeug. */
const PROBE = [
  {
    titel: "Lässt sich die Telefonnummer am Handy antippen?",
    text: "Öffnen Sie Ihre Seite auf dem Handy. Startet mit einem Tipp der Anruf, ist das gut. Müssen Sie erst zoomen, können Anrufe verloren gehen.",
  },
  {
    titel: "Steht oben, was Sie machen und wo?",
    text: "„Willkommen auf unserer Website“ hilft niemandem. „Tischlerei in Altona“ schon.",
  },
  {
    titel: "Kommt eine Testnachricht bei Ihnen an?",
    text: "Schicken Sie sich selbst eine Anfrage über das Formular. Sehen Sie auch im Spam-Ordner nach.",
  },
  {
    titel: "Stimmen Zeiten, Preise und Team noch?",
    text: "Eine alte Öffnungszeit kostet mehr Vertrauen als gar keine.",
  },
  {
    titel: "Wissen Sie, wer die Zugänge hat?",
    text: "Domain, Hosting und Anmeldung sollten bei Ihnen liegen. Wenn nicht, klären wir das zuerst.",
  },
];

const BLEIBT = [
  {
    titel: "Ihre Domain",
    zeile:
      "Sie bleibt auf Ihren Namen eingetragen. Was mit Ihren E-Mail-Postfächern passiert, klären wir vor der Umstellung.",
  },
  {
    titel: "Ihre Adressen bei Google",
    zeile:
      "Alte Adressen leiten wir auf die passenden neuen Seiten um. Danach prüfen wir in der Google Search Console, ob Google alles findet.",
  },
  {
    titel: "Ihre Bilder und Texte",
    zeile:
      "Wir sichern alles vor dem Umbau. Was gut ist, bleibt. Den Rest schreiben wir neu, und Sie lesen gegen.",
  },
];

/** „ab 599 €“ → 599 für die strukturierten Daten. */
const zahl = (betrag: string) => Number(betrag.replace(/\D/g, ""));

const FAQ: { q: string; a: string }[] = [
  {
    q: "Was kostet es, eine Website überarbeiten zu lassen?",
    a: `Das hängt vom Weg ab. Laufende Pflege gibt es ab ${WARTUNG_PREISE.basis} im Monat. ${UEBERNAHME_SATZ} Ein Umbau richtet sich nach dem Aufwand, den Preis nennen wir nach der Durchsicht. Ein Neubau kostet ${STARTER.setup} für eine einzelne Seite und ${BUSINESS.setup} für eine Website mit mehreren Unterseiten, dazu kommt der Monatsbeitrag des Pakets. Alle Preise inkl. 19\u00A0% MwSt. Den Festpreis bekommen Sie schriftlich, bevor wir anfangen.`,
  },
  {
    q: "Umbau oder Neubau: Was lohnt sich?",
    a: "Ein Umbau lohnt sich, wenn die Seite am Handy gut funktioniert und nur Inhalte veraltet sind. Ist die Technik alt, die Seite langsam oder am Handy schlecht lesbar, ist ein Neubau oft günstiger als viele einzelne Reparaturen. Wir sehen uns Ihre Seite an und sagen Ihnen, was wir an Ihrer Stelle tun würden.",
  },
  {
    q: "Relaunch, Redesign, Modernisierung: Was ist der Unterschied?",
    a: "Im Alltag meinen alle drei, dass eine bestehende Website erneuert wird. Genau genommen ändert ein Redesign nur die Gestaltung. Bei einem Relaunch geht die Seite mit neuer Technik oder neuem Aufbau an den Start. Wichtiger als das Wort ist, was bleiben kann und was es kostet. Beides klären wir vorher.",
  },
  {
    q: "Verliere ich dabei meinen Platz bei Google?",
    a: "Ein Wechsel kann die Platzierung vorübergehend bewegen, versprechen kann da niemand etwas. Das Risiko halten wir klein: Alte Adressen leiten wir per 301-Weiterleitung auf die passenden neuen Seiten um, und danach prüfen wir in der Google Search Console, ob Google alles findet.",
  },
  {
    q: "Ist meine Website währenddessen offline?",
    a: "Bei einem Neubau bleibt Ihre alte Seite online, während wir die neue unter einer Testadresse bauen. Umgestellt wird erst, wenn Sie den Test-Link geprüft und freigegeben haben.",
  },
  {
    q: "Der Ersteller meiner Website ist nicht mehr erreichbar. Geht das trotzdem?",
    a: "Meistens ja. Wir sehen zuerst nach, auf wen die Domain eingetragen ist und welche Zugänge es noch gibt. Inhalte, die öffentlich auf der Seite stehen, lassen sich auch ohne Zugang sichern.",
  },
  {
    q: "Können Sie auch WordPress, Wix oder Jimdo überarbeiten?",
    a: "Ja. WordPress-, Wix- und Squarespace-Seiten können wir weiter pflegen. Wollen Sie aus einem Baukasten wie Wix oder Jimdo heraus, bauen wir die Seite neu, weil sich die Gestaltung von dort meist nicht mitnehmen lässt.",
  },
];

export default function WebsiteUeberarbeitenPage() {
  const url = `${SITE_URL}/website-ueberarbeiten`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Website überarbeiten lassen",
      alternateName: ["Website-Relaunch", "Homepage modernisieren"],
      description:
        "Bestehende Websites pflegen, umbauen oder neu bauen, mit kostenloser Durchsicht vorab und schriftlichem Festpreis.",
      provider: { "@id": `${SITE_URL}/#business` },
      areaServed: { "@type": "Country", name: "Deutschland" },
      serviceType: "Website-Relaunch",
      url,
      // Nur die beiden Wege mit festem Einstiegspreis; der Umbau richtet
      // sich nach dem Aufwand. minPrice, weil beides „ab“-Preise sind.
      offers: [
        {
          "@type": "Offer",
          name: "Laufende Pflege",
          url: `${SITE_URL}/wartung`,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            minPrice: zahl(WARTUNG_PREISE.basis),
            priceCurrency: "EUR",
            unitCode: "MON",
            valueAddedTaxIncluded: true,
          },
        },
        {
          "@type": "Offer",
          name: "Neubau zum Festpreis",
          url: `${SITE_URL}/pakete`,
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: zahl(STARTER.setup),
            priceCurrency: "EUR",
            valueAddedTaxIncluded: true,
          },
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Sitalo",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Website überarbeiten",
          item: url,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <div className="bg-background flex min-h-screen flex-col">
      <MarketingHeader cta={false} />
      <Produktleiste
        titel="Alte Website"
        links={[
          { href: "#wege", label: "Drei Wege" },
          { href: "#probe", label: "Selbst prüfen" },
          { href: "#fragen", label: "Fragen" },
        ]}
        cta={{ href: "/audit", label: "Prüfen lassen" }}
      />
      <UnterseiteMain>
        <SeitenKopf
          krumen="Website überarbeiten"
          eyebrow="Werft · Umbau und Neubau"
          titel="Website überarbeiten lassen"
          unter="Ihre Website ist in die Jahre gekommen? Schicken Sie uns die Adresse. Wir sehen sie uns kostenlos an und sagen Ihnen, ob sich Pflege, Umbau oder Neubau lohnt."
          aktionen={
            <>
              <Link href="/audit" className="btn-signal btn-gross">
                Seite kostenlos prüfen lassen
              </Link>
              <MehrLink href={ANFRAGE} groesse="unter">
                Anfrage schreiben
              </MehrLink>
            </>
          }
          meta={
            <span>
              Drei bis fünf konkrete Punkte · meist innerhalb von zwei Werktagen
            </span>
          }
          bild={<VorherNachher griffRing />}
          unterschrift="Links vorher, rechts nachher. Regler ziehen. Die Tischlerei ist frei erfunden."
        />

        <Abschnitt
          id="wege"
          fett="Drei Wege."
          grau="Nicht jede alte Seite muss neu."
        >
          <BildRaster>
            {WEGE.map((w) => (
              <BildKachel
                key={w.titel}
                spalten={4}
                titel={w.titel}
                zeile={w.zeile}
                kinder={
                  <>
                    <p className="mt-4 text-[17px] font-semibold tracking-[-0.022em]">
                      {w.preis}
                    </p>
                    <p className={u.kachelMehr}>
                      {w.mehr}
                      <span aria-hidden="true"> ›</span>
                    </p>
                  </>
                }
                href={w.href}
              />
            ))}
          </BildRaster>
        </Abschnitt>

        <Abschnitt
          id="probe"
          fett="Fünf Fragen an Ihre Seite."
          grau="Mit dem Handy in fünf Minuten."
          unter="Zweimal Nein? Dann lohnt sich ein genauerer Blick."
        >
          <ol
            role="list"
            className="divide-y divide-black/10 rounded-[18px] bg-white px-6 shadow-[0_4px_16px_rgb(0_0_0/0.06)] sm:rounded-[28px] sm:px-8"
          >
            {PROBE.map((p, i) => (
              <li
                key={p.titel}
                className="grid grid-cols-[2rem_1fr] gap-3 py-5"
              >
                <span
                  aria-hidden="true"
                  className="text-gold-ink text-[19px] leading-snug font-semibold tabular-nums"
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[17px] leading-snug font-semibold tracking-[-0.016em] sm:text-[19px]">
                    {p.titel}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-[17px] leading-[1.5] tracking-[-0.022em] text-pretty text-[#424245]">
                    {p.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Abschnitt>

        <Abschnitt
          id="bleibt"
          fett="Was bleibt."
          grau="Sie fangen nicht bei null an."
          rechts={<MehrLink href="/ablauf">So läuft ein Projekt ab</MehrLink>}
        >
          <BildRaster>
            {BLEIBT.map((b) => (
              <BildKachel
                key={b.titel}
                spalten={4}
                titel={b.titel}
                zeile={b.zeile}
              />
            ))}
          </BildRaster>
        </Abschnitt>

        <Abschnitt
          id="fragen"
          fett="Fragen zum Überarbeiten."
          grau="Kurz beantwortet."
          rechts={
            <MehrLink href="/website-kosten">
              Website-Kosten im Überblick
            </MehrLink>
          }
        >
          <div className="min-w-0 divide-y divide-black/10 rounded-[18px] bg-white px-6 shadow-[0_4px_16px_rgb(0_0_0/0.06)] sm:rounded-[28px] sm:px-8">
            {FAQ.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-[17px] leading-snug font-semibold tracking-[-0.016em] sm:text-[19px]">
                    {f.q}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[22px] leading-none font-light text-[#6e6e73] transition-colors group-open:text-[#1d1d1f] group-hover:text-[#1d1d1f]"
                  >
                    <span className="transition-transform group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-[17px] leading-[1.5] tracking-[-0.022em] text-pretty text-[#424245] sm:pr-12">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </Abschnitt>

        <KontaktKarte
          titel="Schicken Sie uns die Adresse Ihrer Seite."
          zeile="Meist innerhalb von zwei Werktagen bekommen Sie drei bis fünf konkrete Punkte, kostenlos. Ob daraus ein Auftrag wird, entscheiden Sie."
          pille={{ href: "/audit", label: "Seite prüfen lassen" }}
          link={{ href: ANFRAGE, label: "Anfrage schreiben" }}
        />
      </UnterseiteMain>
      <MarketingFooter crumb="Website überarbeiten" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}

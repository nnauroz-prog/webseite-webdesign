import type { Spruch } from "@/lib/sprueche-data";

/**
 * Tagesaktuelle Posts: Jeden Morgen schreibt ein automatischer Lauf ein
 * bis drei Karten zu dem, was an diesem Tag in Hamburg los ist (Anlass,
 * Wetter, Termine, Neuigkeiten für kleine Betriebe). Sie haben Vorrang vor
 * der Reserve in lib/sprueche-liste.ts und lib/sprueche-extra.ts; fehlt ein
 * Tag hier, springt die Reserve ein (lib/sprueche-data.ts, postsFuer).
 * Feiertage, Handelstage und Hamburger Termine stehen in lib/anlaesse.ts.
 *
 * Regeln (prüft tests/sprueche.test.ts):
 * - Schlüssel ist der Kalendertag in Hamburg (yyyy-mm-dd), in zeitlicher
 *   Reihenfolge. Neue Tage NUR UNTEN ANHÄNGEN, vergangene Tage nie ändern
 *   (das Journal zeigt die letzten sieben Tage).
 * - Ein bis drei Karten je Tag; die Reihenfolge ist der Platz (0 = Spruch
 *   des Tages, auch auf /journal). Verschiedene Kicker je Tag.
 * - Für jede Karte gelten dieselben Regeln wie für die Reserve: Längen,
 *   Sie-Form oder ohne Anrede, keine Ziffern, Preise, Marken (außer
 *   Google), Garantien, keine erfundenen Zahlen, Kunden, Bewertungen.
 * - Kicker mit Bedeutung: „Red Flag“ ein Warnzeichen auf einer Website,
 *   „Green Flag“ ein gutes Zeichen, „Mythos“ ein verbreiteter Irrtum im
 *   Satz, den der Zusatz richtigstellt (der Satz wird durchgestrichen),
 *   „POV“ eine Szene aus Sicht eines Besuchers.
 * - betont: die Pointe, ein bis drei ganze Wörter, wörtlich aus dem Satz,
 *   am liebsten am Satzende.
 * - anlass: kurz und wahr für genau diesen Tag (3 bis 28 Zeichen, ohne
 *   Ziffern), steht auf dem Bild, etwa „Black Friday“, „Erster Advent“,
 *   „Winterdom läuft“. Daraus entsteht auch das Schlagwort im
 *   Beitragstext (#blackfriday).
 * - quelle: Adresse, auf die sich der Anlass stützt (nur im
 *   Mitgliederbereich zu sehen, nie auf dem Bild).
 * - Kein Satz darf schon in der Reserve oder an einem anderen Tag stehen.
 */
export type AktuellerPost = Spruch & {
  /** Kurzer, wahrer Anlass, steht auf dem Bild: „Black Friday“. */
  anlass: string;
  /** Worauf sich der Anlass stützt (Adresse), nur im Mitgliederbereich. */
  quelle?: string;
};

export const POSTS_AKTUELL: Record<string, AktuellerPost[]> = {
  "2026-11-16": [
    {
      kicker: "Hot Take",
      text: "Ihre Website ist kein Fahrgeschäft.",
      betont: "kein Fahrgeschäft",
      zusatz:
        "Durchgeschüttelt wird auf dem Heiligengeistfeld. Online will man einfach ankommen.",
      thema: "eindruck",
      anlass: "Winterdom läuft",
      quelle: "https://www.hamburg.de/freizeit/dom/termine-337422",
    },
    {
      kicker: "Merken",
      text: "Im Dunkeln wird nicht gebummelt. Es wird gesucht.",
      betont: "gesucht",
      zusatz:
        "Wer jetzt nach Feierabend loszieht, hat das Ziel vorher am Handy gewählt.",
      thema: "google",
      anlass: "Früh dunkel in Hamburg",
      quelle: "https://www.timeanddate.com/astronomy/germany/hamburg",
    },
    {
      kicker: "Real Talk",
      text: "Gutscheine an der Kasse, aber die Website weiß von nichts.",
      betont: "weiß von nichts",
      zusatz:
        "Die Geschenkejagd beginnt bald. Ein Satz zu Wert, Kauf und Abholung reicht.",
      thema: "pflege",
      anlass: "Advent in Sicht",
    },
  ],
  "2026-11-17": [
    {
      kicker: "Mythos",
      text: "Im November verkauft sich nur, was durchgestrichen ist.",
      betont: "durchgestrichen",
      zusatz:
        "Klare Leistung, ehrlicher Preis, freier Termin: Das zieht auch ohne roten Stift.",
      thema: "vertrauen",
      anlass: "Black Friday in Sicht",
    },
    {
      kicker: "Red Flag",
      text: "Die Startseite ist voller als der Rathausmarkt am Samstag.",
      betont: "Rathausmarkt am Samstag",
      zusatz:
        "Für Glühwein schiebt man sich durchs Gedränge. Für eine Website nicht.",
      thema: "eindruck",
      anlass: "Weihnachtsmarkt ab Montag",
      quelle:
        "https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/historischer-weihnachtsmarkt-auf-dem-rathausmarkt-1/",
    },
    {
      kicker: "POV",
      text: "Dom vorbei, Hände kalt, Hunger groß. Wer hat jetzt noch auf?",
      betont: "noch auf",
      zusatz:
        "Gesucht wird im Gehen. Zeiten, Karte und Weg müssen sofort zu sehen sein.",
      thema: "handy",
      anlass: "Winterdom läuft",
      quelle: "https://www.hamburg.de/freizeit/dom/termine-337422",
    },
  ],
  "2026-11-18": [
    {
      kicker: "Mal ehrlich",
      text: "Ihre Website ist der einzige Mitarbeiter, über den sich nie jemand beschwert.",
      betont: "nie jemand beschwert",
      zusatz:
        "Nicht weil sie so gut ist. Wer sich über sie ärgert, sagt nichts. Er ist einfach weg.",
      thema: "eindruck",
      anlass: "Mitte der Woche",
    },
    {
      kicker: "Unpopular Opinion",
      text: "Der Dom sieht jedes Jahr fast gleich aus. Trotzdem wirkt er nie veraltet.",
      betont: "nie veraltet",
      zusatz:
        "Veraltet wirkt nicht das Vertraute. Veraltet wirkt, was nicht mehr stimmt.",
      thema: "pflege",
      anlass: "Winterdom läuft",
      quelle: "https://www.hamburg.de/freizeit/dom/termine-337422",
    },
    {
      kicker: "Website-Wahrheit",
      text: "Ihre Arbeit kann kaum ein Kunde prüfen. Ihre Website schon.",
      betont: "Ihre Website schon",
      zusatz:
        "Also prüft er, was er kann: Zeiten, Fotos, Tippfehler. Gemeint ist Ihre Arbeit.",
      thema: "vertrauen",
      anlass: "Jahresende in Sicht",
    },
  ],
  "2026-11-19": [
    {
      kicker: "Green Flag",
      text: "Die Website sagt auch, was Sie nicht machen.",
      betont: "nicht machen",
      zusatz:
        "Ein klares Nein spart zwei Telefonate. Und macht jedes Ja glaubwürdiger.",
      thema: "vertrauen",
      anlass: "Mitte November",
    },
    {
      kicker: "Real Talk",
      text: "Wer Geschenke sucht, kennt Ihren Namen noch gar nicht.",
      betont: "noch gar nicht",
      zusatz:
        "Er tippt „Geschenk für Gartenfreunde Hamburg“. Steht so ein Satz auf Ihrer Seite?",
      thema: "google",
      anlass: "Fünf Wochen bis Heiligabend",
    },
    {
      kicker: "Hot Take",
      text: "„Individuell“ schreiben fast alle. Darum unterscheidet es Sie von niemandem.",
      betont: "von niemandem",
      zusatz:
        "Ein Beispiel tut es: ein Foto und ein Satz zu einem echten Auftrag.",
      thema: "texte",
      anlass: "Advent in Sicht",
    },
  ],
  "2026-11-20": [
    {
      kicker: "Kurz gesagt",
      text: "Die Frage „Was kostet das?“ beantwortet Ihre Website schon. Mit Schweigen.",
      betont: "Mit Schweigen",
      zusatz:
        "Fehlt jeder Anhaltspunkt, rechnet der Kunde mit teuer. Ein Beispielpreis hält ihn im Gespräch.",
      thema: "anfrage",
      anlass: "Black Friday in Sicht",
    },
    {
      kicker: "Mythos",
      text: "Wer offen hat, muss das nicht extra sagen.",
      betont: "nicht extra sagen",
      zusatz:
        "Vor Feiertagen rechnen viele mit dem Gegenteil. Wer nichts sagt, gilt schnell als zu.",
      thema: "pflege",
      anlass: "Weihnachtszeit naht",
    },
    {
      kicker: "Hand aufs Herz",
      text: "Würden Sie bei sich anfragen, wenn Sie nur die Website kennten?",
      betont: "Website kennten",
      zusatz:
        "Genau so geht es Fremden: kein Handschlag, kein Ruf, nur diese Seite.",
      thema: "eindruck",
      anlass: "Freitag",
    },
  ],
  "2026-11-21": [
    {
      kicker: "Green Flag",
      text: "Unter den Fotos steht, was darauf zu sehen ist.",
      betont: "zu sehen ist",
      zusatz:
        "„Bad in Eimsbüttel, zwei Wochen Arbeit“ macht aus einem schönen Bild einen Beweis.",
      thema: "vertrauen",
      anlass: "Spätherbst",
    },
    {
      kicker: "Mal ehrlich",
      text: "Ihre Website erzählt, was Sie können. Gefragt ist, wie es abläuft.",
      betont: "wie es abläuft",
      zusatz:
        "Wer kommt, wie lange es dauert, was danach passiert. Der Ablauf beruhigt mehr als jedes Können.",
      thema: "texte",
      anlass: "Wochenende",
    },
    {
      kicker: "POV",
      text: "Samstag, Kaffee, Liste für nächste Woche. Drauf steht, wer klar war.",
      betont: "wer klar war",
      zusatz:
        "Am Wochenende wird verglichen und vorgemerkt. Angerufen wird am Montag, wer auf der Liste steht.",
      thema: "anfrage",
      anlass: "Samstag",
    },
  ],
  "2026-11-22": [
    {
      kicker: "Unpopular Opinion",
      text: "Nicht jede Seite braucht einen Knopf, der drängt.",
      betont: "der drängt",
      zusatz:
        "„Jetzt anfragen“ unter jedem Absatz wirkt wie ein Verkäufer, der nicht von der Seite weicht.",
      thema: "anfrage",
      anlass: "Sonntag",
    },
    {
      kicker: "Website-Wahrheit",
      text: "Ruhige Seiten wirken sicherer als laute.",
      betont: "als laute",
      zusatz:
        "Wer unsicher ist, sucht Halt, keine Aufregung. Freier Raum ist dann kein leerer Platz, sondern Ruhe.",
      thema: "eindruck",
      anlass: "Ende November",
    },
    {
      kicker: "Kleiner Reminder",
      text: "Ab morgen ist die Innenstadt voll. Ihre Website bleibt ohne Gedränge.",
      betont: "ohne Gedränge",
      zusatz:
        "Wer im Trubel nichts entscheidet, entscheidet abends daheim. Dort zählt, was in Ruhe zu finden ist.",
      thema: "texte",
      anlass: "Weihnachtsmarkt ab morgen",
      quelle:
        "https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/historischer-weihnachtsmarkt-auf-dem-rathausmarkt-1/",
    },
  ],
  "2026-11-23": [
    {
      kicker: "Website-Wahrheit",
      text: "Wer zweimal klicken muss, um anzurufen, ruft seltener an.",
      betont: "seltener an",
      zusatz:
        "Jeder Schritt mehr ist eine Gelegenheit, es sich anders zu überlegen.",
      thema: "handy",
      anlass: "Montag",
    },
    {
      kicker: "Hot Take",
      text: "Ein Rabatt sagt, was Sie wert sind. Nur leider weniger.",
      betont: "leider weniger",
      zusatz:
        "Wer am Freitag mitzieht, erzieht Kunden zum Warten. Ein klares Angebot braucht keinen Countdown.",
      thema: "vertrauen",
      anlass: "Black Friday am Freitag",
    },
    {
      kicker: "Mythos",
      text: "Im Dezember hat niemand Zeit für einen neuen Anbieter.",
      betont: "neuen Anbieter",
      zusatz:
        "Gerade jetzt wird für Januar geplant. Wer jetzt gefunden wird, ist im neuen Jahr schon im Gespräch.",
      thema: "google",
      anlass: "Wochenstart",
    },
  ],
  "2026-11-24": [
    {
      kicker: "Red Flag",
      text: "Das Formular will mehr wissen als ein Mensch am Telefon.",
      betont: "Mensch am Telefon",
      zusatz:
        "Firma, Budget, Anrede, Rückrufzeit: Jedes Pflichtfeld ist eine Frage, die keiner gestellt hätte.",
      thema: "anfrage",
      anlass: "Dienstag",
    },
    {
      kicker: "Kurz gesagt",
      text: "Eine Seite, die alles anbietet, verkauft nichts davon.",
      betont: "nichts davon",
      zusatz:
        "Wer zwanzig Leistungen nennt, macht die Wahl schwer. Drei Schwerpunkte machen sie leicht.",
      thema: "texte",
      anlass: "Advent ab Sonntag",
    },
    {
      kicker: "Mythos",
      text: "Eine neue Website ist ein Riesenprojekt.",
      betont: "Riesenprojekt",
      zusatz:
        "Am Anfang reichen drei Seiten, die stimmen. Riesig wird es erst, wenn alles auf einmal soll.",
      thema: "pflege",
      anlass: "Weihnachtsmarktzeit",
    },
  ],
  "2026-11-25": [
    {
      kicker: "Real Talk",
      text: "Ihre Website konkurriert nicht mit dem Betrieb nebenan. Sondern mit dem Sofa.",
      betont: "mit dem Sofa",
      zusatz:
        "Der Gegner ist selten der andere Anbieter. Meist ist es „mach ich später“.",
      thema: "eindruck",
      anlass: "Vorweihnachtszeit",
    },
    {
      kicker: "Green Flag",
      text: "Unter dem Formular steht, wann die Antwort kommt.",
      betont: "Antwort kommt",
      zusatz:
        "Wer weiß, worauf er wartet, wartet geduldig. Ohne Angabe fragt er parallel woanders an.",
      thema: "anfrage",
      anlass: "Mitte der Woche",
    },
    {
      kicker: "Unpopular Opinion",
      text: "Ein langer Text ist kein Beweis für Können.",
      betont: "Beweis für Können",
      zusatz:
        "Wer viel weiß, kann es kurz sagen. Lange Absätze lesen sich schnell wie Unsicherheit.",
      thema: "texte",
      anlass: "Mittwoch",
    },
  ],
  "2026-11-26": [
    {
      kicker: "Website-Wahrheit",
      text: "Ihre Website ist die einzige Filiale, die nie zu hat. Und die keiner putzt.",
      betont: "keiner putzt",
      zusatz:
        "Staub heißt online: ein Angebot, das es nicht mehr gibt, und ein Team, das längst anders aussieht.",
      thema: "pflege",
      anlass: "Donnerstag",
    },
    {
      kicker: "Mythos",
      text: "Wer bei Black Friday nicht mitmacht, verpasst Kunden.",
      betont: "verpasst Kunden",
      zusatz:
        "Er verpasst Schnäppchenjäger. Wer bleiben will, sucht jemanden, dem er vertrauen kann.",
      thema: "vertrauen",
      anlass: "Black Friday morgen",
    },
    {
      kicker: "Kleiner Reminder",
      text: "Die beste Zeit, die Website zu prüfen, ist nach einem verlorenen Auftrag.",
      betont: "verlorenen Auftrag",
      zusatz:
        "Beim nächsten Absprung nachfragen, wo es gehakt hat. Die Antwort steht oft auf der Seite.",
      thema: "anfrage",
      anlass: "Advent ab Sonntag",
    },
  ],
  "2026-11-27": [
    {
      kicker: "Real Talk",
      text: "Ihr Angebot ist nicht zu teuer. Es ist zu wenig erklärt.",
      betont: "zu wenig erklärt",
      zusatz:
        "Wer nicht sieht, was im Preis steckt, vergleicht nur die Zahl. Da verliert Gutes gegen Billiges.",
      thema: "texte",
      anlass: "Black Friday",
    },
    {
      kicker: "Merken",
      text: "Kunden vergleichen nicht Websites. Sie vergleichen das Gefühl danach.",
      betont: "das Gefühl danach",
      zusatz:
        "Wer nach drei Klicks weiß, woran er ist, ruft an. Wer verwirrt ist, schließt den Tab.",
      thema: "eindruck",
      anlass: "Freitag",
    },
    {
      kicker: "Green Flag",
      text: "Auf der Seite stehen Ihre Sätze, nicht die einer Agentur.",
      betont: "einer Agentur",
      zusatz:
        "Man hört, wer spricht. Ein echter Satz mit Ecken wirkt glaubwürdiger als glatter Text.",
      thema: "vertrauen",
      anlass: "Weihnachtsmarktzeit",
    },
  ],
  "2026-11-28": [
    {
      kicker: "Kurz gesagt",
      text: "Eine gute Website ist eine Wegbeschreibung, keine Selbstbeschreibung.",
      betont: "keine Selbstbeschreibung",
      zusatz:
        "Oben steht nicht, wer Sie sind, sondern wohin der Besucher will: Termin, Preis, Anruf.",
      thema: "texte",
      anlass: "Samstag",
    },
    {
      kicker: "Website-Wahrheit",
      text: "Handgemacht verkauft sich über die Hände, nicht über das Produkt.",
      betont: "über die Hände",
      zusatz:
        "Ein Foto vom Arbeiten sagt mehr als zehn vom Ergebnis. Man kauft den Menschen dahinter mit.",
      thema: "vertrauen",
      anlass: "Adventsmarkt der Manufaktur",
      quelle:
        "https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/adventsmarkt-im-marktplatz-der-manufakturen-4/",
    },
    {
      kicker: "Mythos",
      text: "Am Wochenende sucht niemand nach Handwerkern.",
      betont: "nach Handwerkern",
      zusatz:
        "Gerade dann. Unter der Woche fehlt die Zeit, am Samstag fällt auf, was kaputt ist.",
      thema: "google",
      anlass: "Erster Advent morgen",
    },
  ],
  "2026-11-29": [
    {
      kicker: "Mal ehrlich",
      text: "Ihre Website arbeitet für Sie. Hat sie je eine Einarbeitung bekommen?",
      betont: "eine Einarbeitung",
      zusatz:
        "Neuen Leuten erklären Sie alles. Ihrer Website haben Sie vielleicht nur ein Logo gegeben.",
      thema: "eindruck",
      anlass: "Sonntag",
    },
    {
      kicker: "Kleiner Reminder",
      text: "Jede Antwort, die auf der Seite fehlt, kommt im Dezember als Anruf zurück.",
      betont: "als Anruf zurück",
      zusatz:
        "Mitten in der vollsten Zeit des Jahres. Ein Satz zu Zeiten und Fristen spart viele davon.",
      thema: "pflege",
      anlass: "Erster Advent",
    },
    {
      kicker: "Real Talk",
      text: "Kunden lesen Ihre Website nicht von oben nach unten. Sie springen.",
      betont: "Sie springen",
      zusatz:
        "Zu Preis, Fotos, Kontakt, in beliebiger Folge. Gut, wenn jeder Teil für sich verständlich ist.",
      thema: "texte",
      anlass: "Adventszeit",
    },
  ],
  "2026-11-30": [
    {
      kicker: "Mythos",
      text: "Wer online nichts verkauft, braucht keine gute Website.",
      betont: "keine gute Website",
      zusatz:
        "Verkauft wird bei Ihnen am Telefon und im Laden. Entschieden wird vorher, auf der Seite.",
      thema: "eindruck",
      anlass: "Cyber Monday",
    },
    {
      kicker: "Green Flag",
      text: "Die Seite nennt einen konkreten nächsten Schritt, keinen allgemeinen.",
      betont: "keinen allgemeinen",
      zusatz:
        "„Anrufen, drei Fragen, ein Termin“ nimmt mehr Angst als jedes „Kontaktieren Sie uns“.",
      thema: "anfrage",
      anlass: "Montag",
    },
    {
      kicker: "Merken",
      text: "Wer zweimal auf Ihrer Seite war, ist nicht unentschlossen. Er sucht etwas.",
      betont: "Er sucht etwas",
      zusatz:
        "Meist eine Antwort, die nirgends steht: Preis, Dauer, ob Sie sein Problem kennen.",
      thema: "texte",
      anlass: "Dezember ab morgen",
    },
  ],
  "2026-12-19": [
    {
      kicker: "Kurz gesagt",
      text: "Jeder Gruß auf der Startseite ist auch ein Datum.",
      betont: "auch ein Datum",
      zusatz: "Im Februar verrät er, wann hier zuletzt jemand aufgeräumt hat.",
      thema: "pflege",
      anlass: "Vierter Advent morgen",
    },
    {
      kicker: "Website-Wahrheit",
      text: "Am Tresen sagen Sie „Bin gleich bei Ihnen“. Nach dem Formular sagt es keiner.",
      betont: "sagt es keiner",
      zusatz:
        "Stille nach dem Absenden fühlt sich an wie ein leerer Laden. Ein Satz, wann Sie antworten, reicht.",
      thema: "vertrauen",
      anlass: "Letzter Samstag vor dem Fest",
    },
    {
      kicker: "Mythos",
      text: "Zwischen den Jahren schaut auf Websites sowieso keiner.",
      betont: "sowieso keiner",
      zusatz:
        "Wer frei hat, liest in Ruhe und fragt dort an, wo es ohne Anruf geht.",
      thema: "anfrage",
      anlass: "Ferien ab Montag",
      quelle:
        "https://www.hamburg.de/leben-in-hamburg/ferien-feiertage-termine-378818",
    },
  ],
  "2026-12-20": [
    {
      kicker: "Hand aufs Herz",
      text: "Bei Ihnen geht der Chef selbst ans Telefon. Steht das irgendwo?",
      betont: "Steht das irgendwo?",
      zusatz:
        "Für Sie ist das Alltag. Für jemanden, der zuletzt in einer Warteschleife hing, ein Grund.",
      thema: "vertrauen",
      anlass: "Vierter Advent",
    },
    {
      kicker: "Mythos",
      text: "Preise auf der Website schrecken Kunden ab.",
      betont: "schrecken Kunden ab",
      zusatz:
        "Ohne Anhaltspunkt rät der Kunde. Wer zu hoch rät, ruft gar nicht erst an.",
      thema: "anfrage",
      anlass: "Winteranfang morgen",
      quelle:
        "https://www.stuttgarter-zeitung.de/panorama/wintersonnenwende-2026-wann-werden-die-tage-wieder-laenger-79853725.html",
    },
    {
      kicker: "Red Flag",
      text: "Das Foto vom leeren Laden sollte ordentlich wirken. Es wirkt verlassen.",
      betont: "wirkt verlassen",
      zusatz:
        "Leere Räume fotografiert man am Ruhetag. So sehen sie dann auch aus.",
      thema: "eindruck",
      anlass: "Sonntag",
    },
  ],
  "2026-12-21": [
    {
      kicker: "Merken",
      text: "Jeder Besucher sucht auf Ihrer Seite ein einziges Wort: seins.",
      betont: "seins",
      zusatz:
        "„Kassenpatient“, „glutenfrei“, „Dachrinne“: Steht es da, liest er weiter. Sonst ist er weg.",
      thema: "texte",
      anlass: "Winteranfang",
      quelle:
        "https://www.stuttgarter-zeitung.de/panorama/wintersonnenwende-2026-wann-werden-die-tage-wieder-laenger-79853725.html",
    },
    {
      kicker: "Real Talk",
      text: "Eine falsche Nummer auf der Website klingelt nie. Darum merkt es keiner.",
      betont: "merkt es keiner",
      zusatz:
        "Fehler, die Stille machen, meldet niemand. Einmal im Monat selbst anrufen reicht.",
      thema: "pflege",
      anlass: "Ferienbeginn in Hamburg",
      quelle:
        "https://www.hamburg.de/leben-in-hamburg/ferien-feiertage-termine-378818",
    },
    {
      kicker: "Hot Take",
      text: "Ein schlichtes Design verzeiht man. Eine offene Frage nicht.",
      betont: "offene Frage nicht",
      zusatz:
        "Die Optik sieht man einmal. Die fehlende Antwort merkt man bei jedem Klick.",
      thema: "eindruck",
      anlass: "Montag",
    },
  ],
  "2026-12-22": [
    {
      kicker: "Mythos",
      text: "Ein Google-Eintrag ersetzt die Website.",
      betont: "ersetzt die Website",
      zusatz:
        "Der Eintrag sagt, wo und wann. Die Website sagt, warum gerade Sie.",
      thema: "google",
      anlass: "Dienstag",
    },
    {
      kicker: "Website-Wahrheit",
      text: "Ihr Angebot ist gewachsen. Die Website kennt noch die Anfänge.",
      betont: "noch die Anfänge",
      zusatz: "Was Sie inzwischen am besten können, kommt darin gar nicht vor.",
      thema: "pflege",
      anlass: "Jahresende naht",
    },
    {
      kicker: "Green Flag",
      text: "Die Seite sagt offen, was passiert, wenn mal etwas schiefgeht.",
      betont: "etwas schiefgeht",
      zusatz:
        "Wer das Unangenehme regelt, bevor es eintritt, wirkt nicht unsicher. Er wirkt erfahren.",
      thema: "vertrauen",
      anlass: "Weihnachtsmarkt bis morgen",
      quelle:
        "https://www.hamburg.de/tourismus/weihnachten-hamburg/weihnachtsmarkt-hamburg/weihnachtsmarkt-rathausmarkt-301092",
    },
  ],
  "2026-12-23": [
    {
      kicker: "Hand aufs Herz",
      text: "Würden Sie dem Menschen auf Ihrem Teamfoto die Haustür öffnen?",
      betont: "die Haustür öffnen",
      zusatz:
        "Wer in fremde Wohnungen kommt, wird vorher genau angesehen. Unscharf und düster lädt keiner ein.",
      thema: "vertrauen",
      anlass: "Heiligabend morgen",
    },
    {
      kicker: "Unpopular Opinion",
      text: "Bescheidenheit wirkt online nicht bescheiden. Sondern leer.",
      betont: "Sondern leer",
      zusatz:
        "Was Sie am Telefon beiläufig erzählen, steht nirgends. Dabei würde genau das überzeugen.",
      thema: "eindruck",
      anlass: "Letzter Weihnachtsmarkttag",
      quelle:
        "https://www.hamburg.de/tourismus/weihnachten-hamburg/weihnachtsmarkt-hamburg/weihnachtsmarkt-rathausmarkt-301092",
    },
    {
      kicker: "Mythos",
      text: "Meine Kunden sind älter, die suchen nicht am Handy.",
      betont: "nicht am Handy",
      zusatz:
        "Sie suchen dort wie alle, oft mit größerer Schrift. Die Frage ist, ob Ihre Seite das aushält.",
      thema: "handy",
      anlass: "Mitte der Woche",
    },
  ],
  "2026-12-24": [
    {
      kicker: "Real Talk",
      text: "Ihr Kunde hat einen Notfall. Sie haben Donnerstag.",
      betont: "Sie haben Donnerstag",
      zusatz:
        "„Das machen wir jede Woche“ beruhigt ihn. Ihnen klingt das nur zu banal für die Website.",
      thema: "vertrauen",
      anlass: "Dienst an Heiligabend",
    },
    {
      kicker: "Website-Wahrheit",
      text: "Manche fragen nie an, weil sie so ungern absagen.",
      betont: "ungern absagen",
      zusatz:
        "„Passt es doch nicht, genügt eine Zeile.“ Wer leicht wieder rauskommt, kommt leichter rein.",
      thema: "anfrage",
      anlass: "Silvester in Sicht",
    },
    {
      kicker: "Hot Take",
      text: "Der strengste Besucher Ihrer Website ist heute die Oma Ihres Azubis.",
      betont: "Oma Ihres Azubis",
      zusatz:
        "Er zeigt ihr, wo er arbeitet. Preise sind ihr egal. Sie will sehen, ob er es gut getroffen hat.",
      thema: "eindruck",
      anlass: "Heiligabend",
    },
  ],
  "2026-12-25": [
    {
      kicker: "Mal ehrlich",
      text: "An Werktagen wird Ihre Seite überflogen. Heute wird sie gelesen.",
      betont: "wird sie gelesen",
      zusatz:
        "Lesen Sie Ihre Seite heute selbst einmal ganz. In Ruhe klingt mancher Satz anders.",
      thema: "texte",
      anlass: "Erster Weihnachtstag",
    },
    {
      kicker: "Merken",
      text: "Das beste Kundenlob fängt mit einem Zweifel an.",
      betont: "mit einem Zweifel",
      zusatz:
        "„Ich war erst skeptisch“: Darin erkennt sich, wer zögert. Jubel überzeugt vor allem Überzeugte.",
      thema: "vertrauen",
      anlass: "Langes Wochenende",
    },
    {
      kicker: "Kurz gesagt",
      text: "Je besser Ihre Arbeit hält, desto gründlicher vergisst man Ihren Namen.",
      betont: "Ihren Namen",
      zusatz:
        "Wo nichts tropft, ruft keiner an. Jahre später sucht der alte Kunde Sie wie ein Fremder.",
      thema: "google",
      anlass: "Freitag",
    },
  ],
  "2026-12-26": [
    {
      kicker: "Unpopular Opinion",
      text: "„Das brauchen Sie nicht“ ist vor Ort Ihr bester Verkaufssatz.",
      betont: "bester Verkaufssatz",
      zusatz:
        "Weil er gegen die eigene Kasse geht. Hat Ihre Website schon einmal abgeraten?",
      thema: "vertrauen",
      anlass: "Zweiter Weihnachtstag",
    },
    {
      kicker: "Website-Wahrheit",
      text: "Ihre Website entsteht am Schreibtisch. Gelesen wird sie im Treppenhaus.",
      betont: "im Treppenhaus",
      zusatz:
        "Eine Hand voll Einkäufe, ein Balken Empfang. Dort zeigt sich, ob sie taugt.",
      thema: "tempo",
      anlass: "Samstag",
    },
    {
      kicker: "Real Talk",
      text: "Wer an einem Feiertag schreibt, hat sich meist schon entschieden.",
      betont: "schon entschieden",
      zusatz:
        "Er will nur wissen, ob Sie passen. Wie schnell die Antwort kommt, merkt er sich.",
      thema: "anfrage",
      anlass: "Montag geht es weiter",
    },
  ],
  "2026-12-27": [
    {
      kicker: "Hand aufs Herz",
      text: "Ihr Website-Text hat noch nie ein fragendes Gesicht gesehen.",
      betont: "fragendes Gesicht",
      zusatz:
        "Am Tresen merken Sie das und sagen es anders. Online bleibt der Satz einfach stehen.",
      thema: "texte",
      anlass: "Sonntag",
    },
    {
      kicker: "Kurz gesagt",
      text: "Websites werden selten zu klein. Sie werden zu voll.",
      betont: "zu voll",
      zusatz:
        "Jedes Jahr kommt etwas dazu, nie etwas weg. Was ist seit Jahren niemandem mehr aufgefallen?",
      thema: "eindruck",
      anlass: "Letzter Sonntag im Jahr",
    },
    {
      kicker: "Red Flag",
      text: "„Bis Montag geschlossen“: Ist Montag nun offen oder nicht?",
      betont: "offen oder nicht",
      zusatz:
        "Nennen Sie den ersten Tag, an dem wieder offen ist. Ein Wort mehr, ein Anruf weniger.",
      thema: "pflege",
      anlass: "Zwischen den Jahren",
    },
  ],
  "2026-12-28": [
    {
      kicker: "Merken",
      text: "Fotos alter Aufträge zeigen weniger, was war, als was kommt.",
      betont: "als was kommt",
      zusatz:
        "Wer Dachrinnen zeigt, wird nach Dachrinnen gefragt. Welche Arbeit hätten Sie gern öfter?",
      thema: "eindruck",
      anlass: "Jahreswechsel",
    },
    {
      kicker: "Real Talk",
      text: "Wer vier Tage auf Antwort wartet, hat längst zweimal gefragt.",
      betont: "zweimal gefragt",
      zusatz:
        "Liegt die Anfrage von Donnerstag heute auch schon bei einem anderen auf dem Tisch?",
      thema: "anfrage",
      anlass: "Nach den Feiertagen",
    },
    {
      kicker: "Website-Wahrheit",
      text: "Mancher ruft nicht an, weil er erst den Keller aufräumen müsste.",
      betont: "den Keller aufräumen",
      zusatz:
        "Sie haben schon ganz andere Keller gesehen. Nur weiß das niemand außer Ihnen.",
      thema: "vertrauen",
      anlass: "Zwischen den Jahren",
    },
  ],
  "2026-12-29": [
    {
      kicker: "Hot Take",
      text: "Ihr schönstes Projekt verschreckt manchmal den kleinen Auftrag.",
      betont: "den kleinen Auftrag",
      zusatz:
        "Wer das Traumbad sieht, traut sich mit dem tropfenden Hahn nicht mehr zu fragen.",
      thema: "eindruck",
      anlass: "Dienstag",
    },
    {
      kicker: "Hand aufs Herz",
      text: "Kann man Ihre Internetadresse weitersagen, ohne sie zu buchstabieren?",
      betont: "zu buchstabieren",
      zusatz:
        "Weitergegeben wird sie am Telefon und über den Tresen, nicht als Lesezeichen.",
      thema: "google",
      anlass: "Übermorgen Silvester",
    },
    {
      kicker: "Kurz gesagt",
      text: "Am Telefon sind Sie oft zu dritt: Sie, der Kunde und Ihre Seite.",
      betont: "und Ihre Seite",
      zusatz: "Er hat sie offen, während Sie reden. Was dort steht, redet mit.",
      thema: "anfrage",
      anlass: "Jahresende",
    },
  ],
  "2026-12-31": [
    {
      kicker: "Unpopular Opinion",
      text: "Zum neuen Jahr verspricht jeder Veränderung. Kunden wollen das Gegenteil.",
      betont: "das Gegenteil",
      zusatz:
        "Dieselbe Nummer, dieselben Gesichter, dieselbe Arbeit. Das darf ruhig dastehen.",
      thema: "vertrauen",
      anlass: "Silvester",
    },
    {
      kicker: "Merken",
      text: "Das Letzte vor dem Abschließen: der Tag, an dem Sie wieder da sind.",
      betont: "wieder da sind",
      zusatz:
        "Bis Montag ist in vielen Betrieben niemand da. So lange steht Ihre Seite für Sie.",
      thema: "pflege",
      anlass: "Letzter Tag des Jahres",
    },
    {
      kicker: "Real Talk",
      text: "Heute wird abgehakt, was das ganze Jahr liegen geblieben ist.",
      betont: "liegen geblieben ist",
      zusatz:
        "Was heute Abend ankommt, ist ein Vorsatz. Am Montag ist er schon kleiner.",
      thema: "anfrage",
      anlass: "Morgen Neujahr",
    },
  ],
  "2027-01-01": [
    {
      kicker: "Hand aufs Herz",
      text: "Beim Abendbrot entscheiden zwei. Ihre Website hat nur einer gelesen.",
      betont: "nur einer gelesen",
      zusatz:
        "Er erklärt Sie jetzt in einem Satz. Hat die Seite ihm einen mitgegeben?",
      thema: "texte",
      anlass: "Neujahr",
    },
    {
      kicker: "Red Flag",
      text: "Seit heute Nacht steht unten auf vielen Seiten das falsche Jahr.",
      betont: "das falsche Jahr",
      zusatz: "Wer prüft, ob es Sie noch gibt, schaut genau dort nach.",
      thema: "eindruck",
      anlass: "Erster Tag im Jahr",
    },
    {
      kicker: "Kurz gesagt",
      text: "Ein neues Handy kennt Ihre Seite nicht mehr.",
      betont: "nicht mehr",
      zusatz:
        "Lesezeichen weg, Verlauf weg. Gesucht wird wieder nach dem Namen.",
      thema: "handy",
      anlass: "Langes Wochenende",
    },
  ],
  "2027-01-02": [
    {
      kicker: "Merken",
      text: "Ihre Antwort auf eine Bewertung liest der Verfasser nie wieder.",
      betont: "nie wieder",
      zusatz:
        "Sie steht für alle da, die nach ihm kommen. Besonders die Antwort auf Kritik.",
      thema: "google",
      anlass: "Samstag",
    },
    {
      kicker: "Website-Wahrheit",
      text: "Wird der Laden umgeräumt, sucht selbst der Stammkunde die Butter.",
      betont: "die Butter",
      zusatz:
        "Bei einer neuen Website ist es genauso. Ein Hinweis vorher nimmt den Ärger.",
      thema: "pflege",
      anlass: "Erstes Wochenende im Jahr",
    },
    {
      kicker: "Hot Take",
      text: "Wer Sie weiterempfiehlt, legt den eigenen Ruf mit auf den Tisch.",
      betont: "auf den Tisch",
      zusatz:
        "Deshalb empfiehlt niemand gern etwas, das sich schwer erklären lässt.",
      thema: "vertrauen",
      anlass: "Januar",
    },
  ],
};

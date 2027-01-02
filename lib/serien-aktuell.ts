import type { StorySerie } from "@/lib/story-serie";

/**
 * Story-Serie des Tages: Jeden Morgen schreibt der Morgenlauf zu den drei
 * Tageskarten (lib/posts-aktuell.ts) eine Serie aus drei bis fünf
 * Story-Bildern, die zusammen eine kleine Geschichte zum Tag erzählen.
 * Sie erscheint nur im Story-Studio (/admin/story).
 *
 * Regeln (prüft tests/story-serie.test.ts, dieselben wie in der Redaktion
 * des Studios: pruefeSerie in lib/story-serie.ts):
 * - Schlüssel ist der Kalendertag in Hamburg (yyyy-mm-dd), in zeitlicher
 *   Reihenfolge. Neue Tage NUR UNTEN ANHÄNGEN, vergangene Tage nie ändern.
 * - Drei bis fünf Bilder: zuerst der Aufhänger, dann Problem, Lösung,
 *   zuletzt die Einladung zur Anfrage.
 * - Für jedes Bild gelten die Regeln einer Karte (lib/karten-regeln.ts).
 * - titel: kurz und wahr für diesen Tag, steht auf jedem Bild.
 * - Die Bilder lesen sich hintereinander wie eine Geschichte: Jedes
 *   bringt sie einen Schritt weiter, keines wiederholt ein Wort oder
 *   einen Gedanken des vorigen. betont ist die Pointe (ein bis drei
 *   ganze Wörter, am liebsten am Satzende).
 * - Das letzte Bild lädt ein, kurz zu schreiben, was gebraucht wird.
 *   Adresse und Telefon setzt der Zeichner selbst dazu (lib/story-bild.ts),
 *   sie gehören nicht in den Text.
 * - Kein Satz darf schon in der Reserve, bei den tagesaktuellen Karten
 *   oder in einer anderen Serie stehen.
 */
export const SERIEN_AKTUELL: Record<string, StorySerie> = {
  "2026-11-17": {
    titel: "Früh dunkel in Hamburg",
    quelle: "https://www.timeanddate.com/astronomy/germany/hamburg",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "Hand aufs Herz",
        text: "Wer antwortet bei Ihnen nach Feierabend?",
        betont: "Feierabend",
        zusatz:
          "Kurz nach vier geht in Hamburg die Sonne unter. Gesucht wird dann vom Sofa aus.",
        thema: "anfrage",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Viele Websites gehen einfach mit nach Hause.",
        betont: "nach Hause",
        zusatz:
          "Zeiten vom Sommer, ein Formular ohne Antwort, das Telefon erst morgen wieder.",
        thema: "pflege",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Eine gute Website übernimmt die Nachtschicht.",
        betont: "Nachtschicht",
        zusatz:
          "Sie sagt, was Sie anbieten und wann Sie da sind. Und nimmt die Anfrage gleich an.",
        thema: "vertrauen",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Erzählen Sie uns kurz, was Sie brauchen.",
        betont: "was Sie brauchen",
        zusatz: "Ein paar Zeilen im Anfrageformular genügen. Wir melden uns.",
        thema: "anfrage",
      },
    ],
  },
  "2026-11-18": {
    titel: "Black Friday naht",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "Hot Take",
        text: "Am Black Friday verkauft nicht der Rabatt, sondern das Ende.",
        betont: "das Ende",
        zusatz:
          "Was morgen vorbei ist, holt Leute vom Sofa. Ein Dauerangebot kann warten.",
        thema: "anfrage",
      },
      {
        rolle: "problem",
        kicker: "Real Talk",
        text: "Auf Ihrer Website gilt alles jederzeit. Also eilt nichts.",
        betont: "eilt nichts",
        zusatz:
          "Aus „Schau ich später an“ wird so leicht nie. Nicht aus Desinteresse: Es fehlt ein Grund für heute.",
        thema: "anfrage",
      },
      {
        rolle: "loesung",
        kicker: "Merken",
        text: "Nennen Sie offen, was bald nicht mehr geht.",
        betont: "nicht mehr geht",
        zusatz:
          "Bestellschluss für Festtagstorten, letzte Termine vor den Feiertagen: wahr, konkret, gut sichtbar.",
        thema: "pflege",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Schreiben Sie uns, bis wann man bei Ihnen dran sein muss.",
        betont: "dran sein muss",
        zusatz:
          "Zwei, drei Sätze reichen. Wir zeigen, wo das auf Ihre Seite gehört.",
        thema: "anfrage",
      },
    ],
  },
  "2026-11-19": {
    titel: "Weihnachtsmarkt ab Montag",
    quelle:
      "https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/historischer-weihnachtsmarkt-auf-dem-rathausmarkt-1/",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "Hand aufs Herz",
        text: "Findet Sie jemand, der Ihre Straße nicht kennt?",
        betont: "nicht kennt",
        zusatz:
          "Ab Montag kommen Gäste zum Weihnachtsmarkt, die sich hier nicht auskennen.",
        thema: "eindruck",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "„Gleich bei der alten Post“ hilft nur, wer die alte Post kennt.",
        betont: "alte Post kennt",
        zusatz:
          "Für Einheimische geschrieben, von Fremden gelesen. Die suchen kurz und gehen dann woandershin.",
        thema: "texte",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Der Weg beginnt dort, wo Fremde gerade stehen.",
        betont: "gerade stehen",
        zusatz:
          "Von der Haltestelle oder vom bekannten Platz aus, dazu ein Foto vom Eingang.",
        thema: "handy",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Erzählen Sie uns, woran man Ihren Eingang erkennt.",
        betont: "Ihren Eingang erkennt",
        zusatz:
          "Ein Stichwort pro Abbiegung reicht. Den Rest bauen wir auf Ihrer Seite.",
        thema: "anfrage",
      },
    ],
  },
  "2026-11-20": {
    titel: "Lieber nicht anrufen",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "POV",
        text: "Nummer gefunden, Daumen drüber. Und dann doch lieber morgen.",
        betont: "lieber morgen",
        zusatz:
          "Anrufen heißt erklären, was man selbst nicht genau weiß. Das schiebt man gern vor sich her.",
        thema: "handy",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Auf der Seite gibt es nur einen Weg zu Ihnen: das Telefon.",
        betont: "das Telefon",
        zusatz:
          "Wer zögert, hat keinen leiseren Weg. Also nimmt er gar keinen.",
        thema: "anfrage",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Ein zweiter Weg zu Ihnen kostet weniger Mut.",
        betont: "weniger Mut",
        zusatz:
          "Ein Formular mit drei kurzen Feldern oder ein Rückruf zur Wunschzeit. Leise genügt.",
        thema: "eindruck",
      },
      {
        rolle: "einladung",
        kicker: "Merken",
        text: "Schreiben Sie uns, wie Kunden Sie heute erreichen.",
        betont: "heute erreichen",
        zusatz:
          "Ein paar Stichworte genügen. Wir zeigen, wo ein leiserer Weg hinpasst.",
        thema: "anfrage",
      },
    ],
  },
  "2026-11-21": {
    titel: "Wer liest mit",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "Hand aufs Herz",
        text: "Wer schreibt Ihnen, wenn er nicht weiß, wer es liest?",
        betont: "wer es liest",
        zusatz:
          "Ein Formular ohne Gesicht fühlt sich an wie ein Briefkasten im Nirgendwo.",
        thema: "vertrauen",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "„Ihr Team freut sich auf Sie“ klingt nach Callcenter.",
        betont: "nach Callcenter",
        zusatz:
          "Wer nicht weiß, wer antwortet, rechnet mit Warteschleife. Und schreibt lieber woanders hin.",
        thema: "texte",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Neben dem Formular steht, wer antwortet. Mit Foto und Vornamen.",
        betont: "Foto und Vornamen",
        zusatz:
          "„Hier antworte ich selbst.“ Ein Satz, ein Gesicht, und aus Kontakt wird ein Gespräch.",
        thema: "vertrauen",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Erzählen Sie uns, wer bei Ihnen die Anfragen liest.",
        betont: "Anfragen liest",
        zusatz:
          "Ein Vorname reicht für den Anfang. Wir melden uns und zeigen, wie das aussieht.",
        thema: "anfrage",
      },
    ],
  },
  "2026-11-22": {
    titel: "In Kundenworten",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "POV",
        text: "Wasserfleck an der Decke. Was tippt man jetzt ins Handy?",
        betont: "ins Handy",
        zusatz:
          "Bestimmt nicht „Leckortung“. Sondern genau das, was man sieht.",
        thema: "handy",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Auf der Seite stehen nur Fachwörter, die Kunden nie benutzen.",
        betont: "nie benutzen",
        zusatz:
          "Sie beschreiben Ihre Arbeit. Gesucht wird aber das Problem, und davon steht dort nichts.",
        thema: "texte",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Die Seite nennt zuerst das Problem, dann die Leistung.",
        betont: "zuerst das Problem",
        zusatz:
          "„Feuchter Fleck an der Wand?“ als Überschrift, darunter, was Sie dagegen tun.",
        thema: "google",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Erzählen Sie uns, womit Kunden bei Ihnen anrufen.",
        betont: "bei Ihnen anrufen",
        zusatz:
          "Die ersten Sätze am Telefon verraten, wonach gesucht wird. Damit fangen wir an.",
        thema: "anfrage",
      },
    ],
  },
  "2026-11-23": {
    titel: "Weihnachtsmarkt eröffnet",
    quelle:
      "https://www.hamburg.de/tourismus/weihnachten-hamburg/weihnachtsmarkt-hamburg/weihnachtsmarkt-rathausmarkt-301092",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "Real Talk",
        text: "An der Glühweinbude entscheidet man in einer Sekunde. Warum?",
        betont: "Warum",
        zusatz:
          "Ware, Preis und ein Gesicht, alles auf einen Blick. Niemand muss erst fragen.",
        thema: "eindruck",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Auf vielen Websites muss man sich das alles erst zusammensuchen.",
        betont: "erst zusammensuchen",
        zusatz:
          "Leistung auf einer Seite, Preis nirgends, das Team ganz unten. An so einen Stand ginge keiner.",
        thema: "texte",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Die erste Seite zeigt, was es gibt, was es ungefähr kostet und wer da steht.",
        betont: "wer da steht",
        zusatz:
          "Drei Dinge auf einen Blick. Alles andere darf eine Ebene tiefer warten.",
        thema: "vertrauen",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Erzählen Sie uns, was an Ihrem Stand ganz vorne läge.",
        betont: "ganz vorne läge",
        zusatz:
          "Daraus bauen wir die erste Seite. Ihre Antwort darf ganz kurz sein.",
        thema: "anfrage",
      },
    ],
  },
  "2026-11-24": {
    titel: "Vorher und nachher",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "POV",
        text: "Ein Foto vom fertigen Bad. Schön. Aber wie sah es vorher aus?",
        betont: "vorher aus",
        zusatz:
          "Erst der Vergleich zeigt, was Sie können. Das Ergebnis allein sieht aus wie ein Katalog.",
        thema: "eindruck",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Auf der Seite stehen nur Fotos aus dem Katalog des Herstellers.",
        betont: "des Herstellers",
        zusatz:
          "Die kennt der Kunde schon von woanders. Ihre eigene Arbeit sieht er nirgends.",
        thema: "vertrauen",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Ein Vorher-Bild, ein Nachher-Bild, ein Satz dazu.",
        betont: "ein Satz dazu",
        zusatz: "Ein Handyfoto von der Baustelle reicht. Echt schlägt schön.",
        thema: "vertrauen",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Erzählen Sie uns, welcher Auftrag Sie zuletzt stolz gemacht hat.",
        betont: "stolz gemacht hat",
        zusatz:
          "Davon ein Vorher und ein Nachher, und Ihre Seite hat ihr bestes Bild.",
        thema: "anfrage",
      },
    ],
  },
  "2026-11-25": {
    titel: "Zwei Antworten",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "POV",
        text: "Google sagt geöffnet, die Website sagt geschlossen. Wem glaubt man?",
        betont: "Wem glaubt man",
        zusatz:
          "Keinem von beiden. Wer zwei Antworten bekommt, nimmt einen dritten Anbieter.",
        thema: "google",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Zeiten, Preise und Telefonnummer stehen an drei Orten verschieden.",
        betont: "drei Orten verschieden",
        zusatz:
          "Profil, Website, Aushang: Jede Abweichung sieht nach Nachlässigkeit aus, auch wenn sie keine ist.",
        thema: "vertrauen",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Eine Stelle ist die Quelle, alles andere schreibt von ihr ab.",
        betont: "von ihr ab",
        zusatz:
          "Erst auf der Website ändern, dann im Profil. Fünf Minuten, einmal im Monat.",
        thema: "pflege",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Schreiben Sie uns, wo Ihre Angaben überall stehen.",
        betont: "überall stehen",
        zusatz:
          "Ein paar Links genügen. Wir melden uns mit einem Blick von außen.",
        thema: "anfrage",
      },
    ],
  },
  "2026-11-26": {
    titel: "Für Stammkunden",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "Hand aufs Herz",
        text: "Ihre Stammkunden besuchen die Website auch. Nur anders.",
        betont: "Nur anders",
        zusatz:
          "Sie suchen nicht, wer Sie sind. Sie suchen schnell eine Zeit, eine Nummer, einen Termin.",
        thema: "vertrauen",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Für Stammkunden ist der Weg zum Termin oft der längste.",
        betont: "der längste",
        zusatz:
          "Erst Werbetext, dann Leistungen, ganz unten die Nummer. Treue wird mit Scrollen bestraft.",
        thema: "handy",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Ganz oben steht eine Zeile für alle, die schon wissen, was sie wollen.",
        betont: "was sie wollen",
        zusatz:
          "Termin, Telefon, Zeiten in einer Reihe. Neue lesen weiter, Treue sind schon fertig.",
        thema: "eindruck",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Erzählen Sie uns, was Ihre Stammkunden am häufigsten wollen.",
        betont: "am häufigsten wollen",
        zusatz: "Daraus wird die Zeile ganz oben. Ein paar Worte reichen.",
        thema: "anfrage",
      },
    ],
  },
  "2026-11-27": {
    titel: "Zurücklegen lassen",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "POV",
        text: "Geschenk gefunden, Laden zwei Straßen weiter. Kann ich es heute holen?",
        betont: "heute holen",
        zusatz:
          "Die Antwort entscheidet zwischen Ihrem Laden und dem großen Versand.",
        thema: "handy",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Auf der Seite steht nicht, ob man etwas zurücklegen lassen kann.",
        betont: "zurücklegen lassen kann",
        zusatz:
          "Also bestellt man dort, wo es ein Knopf erledigt. Auch wenn Ihr Laden näher ist.",
        thema: "anfrage",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Ein Satz genügt: anrufen, zurücklegen lassen, morgen abholen.",
        betont: "morgen abholen",
        zusatz:
          "Kein Shop nötig. Nur die Einladung, es auf dem kurzen Weg zu versuchen.",
        thema: "pflege",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Erzählen Sie uns, was man bei Ihnen vor dem Fest holen kann.",
        betont: "vor dem Fest",
        zusatz:
          "Daraus machen wir einen Satz, den man auf Ihrer Seite sofort findet.",
        thema: "anfrage",
      },
    ],
  },
  "2026-11-28": {
    titel: "Nach dem Piepton",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "POV",
        text: "Mailbox. „Rufen Sie später wieder an.“ Und wann genau ist später?",
        betont: "genau ist später",
        zusatz:
          "Wer nicht weiß, wann es klappt, versucht es selten ein zweites Mal.",
        thema: "handy",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Die Ansage schickt weg, statt weiterzuhelfen.",
        betont: "statt weiterzuhelfen",
        zusatz:
          "Dabei hört dort jemand zu, der gerade etwas will. Ohne Ziel legt er auf und sucht weiter.",
        thema: "anfrage",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Die Ansage nennt die Website, und dort steht, wie es weitergeht.",
        betont: "wie es weitergeht",
        zusatz:
          "Zeiten, Formular, Rückruf: Aus einem verpassten Anruf wird eine Anfrage.",
        thema: "pflege",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Erzählen Sie uns, was Ihre Mailbox heute sagt.",
        betont: "Mailbox heute sagt",
        zusatz: "Daraus machen wir die Seite, auf die Ihre Ansage verweist.",
        thema: "anfrage",
      },
    ],
  },
  "2026-11-29": {
    titel: "Wie bezahlt man",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "Hand aufs Herz",
        text: "Zahlt man bei Ihnen mit Karte? Die Frage stellt sich vor der Tür.",
        betont: "vor der Tür",
        zusatz:
          "Wer es nicht weiß, kommt mit leerem Portemonnaie, oder kommt gar nicht erst.",
        thema: "vertrauen",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Auf der Website steht nichts zu Bezahlung, Anzahlung oder Rechnung.",
        betont: "oder Rechnung",
        zusatz:
          "Gerade bei größeren Aufträgen ist das die stille Frage: Muss ich etwas vorstrecken?",
        thema: "anfrage",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Ein kurzer Absatz sagt, wie und wann bezahlt wird.",
        betont: "wann bezahlt wird",
        zusatz:
          "Karte vor Ort, Rechnung nach Abschluss: Klarheit nimmt die letzte Hürde vor dem Anruf.",
        thema: "texte",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Erzählen Sie uns, wie man bei Ihnen bezahlt.",
        betont: "bei Ihnen bezahlt",
        zusatz: "Daraus wird ein Absatz, der eine Frage weniger offenlässt.",
        thema: "anfrage",
      },
    ],
  },
  "2026-11-30": {
    titel: "Ohne Lesebrille",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "POV",
        text: "Die Brille liegt im Auto. Die Öffnungszeiten stehen in grauer Mini-Schrift.",
        betont: "grauer Mini-Schrift",
        zusatz:
          "Wer nicht lesen kann, ruft nicht an. Er sucht eine Seite, die er lesen kann.",
        thema: "handy",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Hellgrau auf Weiß sieht edel aus und liest sich wie Nebel.",
        betont: "wie Nebel",
        zusatz:
          "Draußen am Handy, bei Wintersonne oder im Dunkeln. Schick hilft nichts, wenn es keiner entziffert.",
        thema: "eindruck",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Dunkle Schrift, ruhige Größe, ein Gedanke pro Absatz.",
        betont: "pro Absatz",
        zusatz: "Lesbar ist nicht langweilig. Lesbar ist höflich.",
        thema: "texte",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Erzählen Sie uns, wer Ihre Seite liest.",
        betont: "Seite liest",
        zusatz:
          "Laufkundschaft oder Stammgäste von früher: Danach richtet sich, wie wir sie bauen.",
        thema: "anfrage",
      },
    ],
  },
  "2026-12-19": {
    titel: "Was die anderen nehmen",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "POV",
        text: "Glühweinstand, lange Tafel. Man bestellt, was der Vordermann hält.",
        betont: "der Vordermann hält",
        zusatz:
          "Nicht aus Bequemlichkeit. Wer neu ist, sucht ein Zeichen, dass die Wahl passt.",
        thema: "eindruck",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Online gibt es keinen Vordermann. Nur eine lange Liste ohne Hinweis.",
        betont: "ohne Hinweis",
        zusatz:
          "Alles gleich groß nebeneinander: Wer neu ist, wählt nicht. Er verschiebt es.",
        thema: "texte",
      },
      {
        rolle: "loesung",
        kicker: "Merken",
        text: "Ein Satz wie „Damit fangen viele an“ ersetzt den Vordermann.",
        betont: "ersetzt den Vordermann",
        zusatz:
          "Nur, wenn es stimmt. Dann nimmt er Neuen die Angst, falsch zu wählen.",
        thema: "vertrauen",
      },
      {
        rolle: "einladung",
        kicker: "Kleiner Reminder",
        text: "Erzählen Sie uns, womit Ihre Kunden meistens anfangen.",
        betont: "meistens anfangen",
        zusatz:
          "Erstberatung, Kleinauftrag oder Probetermin: Wir setzen es dahin, wo Neue zuerst schauen.",
        thema: "anfrage",
      },
    ],
  },
  "2026-12-20": {
    titel: "Der Tab daneben",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "Website-Wahrheit",
        text: "Verglichen werden Sie nicht mit dem Besten, sondern mit dem Letzten.",
        betont: "mit dem Letzten",
        zusatz:
          "Gegen einen Konzern müssen Sie nicht antreten. Nur gegen den Tab daneben.",
        thema: "eindruck",
      },
      {
        rolle: "problem",
        kicker: "POV",
        text: "Abends, Sofa, vier Seiten offen. Alle versprechen Qualität und Zuverlässigkeit.",
        betont: "Qualität und Zuverlässigkeit",
        zusatz:
          "Wenn alle dasselbe sagen, bleibt keiner hängen. Dann entscheidet der Zufall.",
        thema: "texte",
      },
      {
        rolle: "loesung",
        kicker: "Merken",
        text: "Ein Satz, den der Tab daneben nicht sagen kann, macht den Unterschied.",
        betont: "nicht sagen kann",
        zusatz:
          "„Auch samstags“, „Nur Altbau“, „Hunde willkommen“: Konkretes bleibt hängen.",
        thema: "texte",
      },
      {
        rolle: "einladung",
        kicker: "Real Talk",
        text: "Erzählen Sie uns, was nur bei Ihnen so ist.",
        betont: "nur bei Ihnen",
        zusatz:
          "Das kleine Detail, das Stammkunden längst kennen. Daraus wird der Satz, der hängen bleibt.",
        thema: "anfrage",
      },
    ],
  },
  "2026-12-21": {
    titel: "Besuch bei den Eltern",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "POV",
        text: "Besuch zum Fest: Der Sohn sieht, was die Mutter nicht mehr schafft.",
        betont: "nicht mehr schafft",
        zusatz:
          "Gesucht wird dann vom Sofa der Eltern aus. Oder später, aus einer anderen Stadt.",
        thema: "eindruck",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Die Seite redet nur mit der Mutter. Gesucht hat der Sohn aus Köln.",
        betont: "Sohn aus Köln",
        zusatz:
          "Er fragt anderes: Wer kommt, wie läuft der Anfang, geht das auch aus der Ferne?",
        thema: "texte",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Ein Absatz für Angehörige: Was sie von weit weg regeln können.",
        betont: "von weit weg",
        zusatz:
          "Rückruf zu einer festen Zeit, Abstimmung per Mail, wer vor Ort aufschließt.",
        thema: "vertrauen",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Erzählen Sie uns, wer bei Ihnen eigentlich anruft.",
        betont: "eigentlich anruft",
        zusatz:
          "Manchmal ist es nicht der Kunde selbst. Dann schreiben wir auch für den, der sucht.",
        thema: "anfrage",
      },
    ],
  },
  "2026-12-22": {
    titel: "Gutschein unterm Baum",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "POV",
        text: "Unterm Baum ein Gutschein von Ihnen. Der Beschenkte kennt Sie nicht.",
        betont: "kennt Sie nicht",
        zusatz:
          "Der Schenker hat entschieden. Ob er sich freut, entscheidet Ihre Website.",
        thema: "eindruck",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Wie man den Gutschein einlöst, steht nirgends.",
        betont: "steht nirgends",
        zusatz:
          "Termin nötig? Auch online? Wer zögert, legt ihn in die Schublade. Dort liegt er bis zum Umzug.",
        thema: "texte",
      },
      {
        rolle: "loesung",
        kicker: "Merken",
        text: "Drei Zeilen „Gutschein einlösen“ machen aus einem Geschenk einen Termin.",
        betont: "einen Termin",
        zusatz:
          "Wie, wo, ob mit Anmeldung. Mehr braucht der Beschenkte nicht für den ersten Schritt.",
        thema: "vertrauen",
      },
      {
        rolle: "einladung",
        kicker: "Kleiner Reminder",
        text: "Erzählen Sie uns, was man bei Ihnen verschenken kann.",
        betont: "verschenken kann",
        zusatz: "Daraus wird ein Absatz, den auch Beschenkte sofort verstehen.",
        thema: "anfrage",
      },
    ],
  },
  "2026-12-23": {
    titel: "Keine dumme Frage",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "Real Talk",
        text: "Der Anruf scheitert selten am Preis. Eher an der Angst vor der dummen Frage.",
        betont: "der dummen Frage",
        zusatz:
          "Braucht man einen Termin? Darf man einfach vorbeikommen? Ist das zu klein für Sie?",
        thema: "eindruck",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Steht die Antwort nirgends, bleibt nur der Anruf. Und genau der fällt schwer.",
        betont: "fällt schwer",
        zusatz:
          "Keiner merkt, dass er da war. Er ist einfach leise wieder gegangen.",
        thema: "texte",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Drei Fragen, die sich keiner zu stellen traut. Mit Antwort.",
        betont: "Mit Antwort",
        zusatz:
          "Wer seine Frage schon beantwortet sieht, ruft mit einer besseren an.",
        thema: "vertrauen",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Erzählen Sie uns, was Kunden am Telefon fast entschuldigend fragen.",
        betont: "fast entschuldigend fragen",
        zusatz:
          "Genau diese Fragen gehören auf die Seite. Gut beantwortet, ohne Fachwort.",
        thema: "anfrage",
      },
    ],
  },
  "2026-12-24": {
    titel: "Guter Rat zum Fest",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "Mal ehrlich",
        text: "Den besten Rat geben Sie oft zuletzt. Der Kunde steht schon in der Tür.",
        betont: "in der Tür",
        zusatz:
          "„Kleine Hitze, und vor dem Anschneiden ruhen lassen.“ Er nickt, die Tasche in der Hand.",
        thema: "eindruck",
      },
      {
        rolle: "problem",
        kicker: "POV",
        text: "Abends am Herd: Der Metzger hat doch noch etwas gesagt. Nur was?",
        betont: "Nur was",
        zusatz:
          "Der Laden ist zu. Also sucht man am Handy, und am Ende rettet ein Fremder den Braten.",
        thema: "handy",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Eine kurze Seite „Für zu Hause“ sagt es gern noch einmal.",
        betont: "gern noch einmal",
        zusatz:
          "Aufwärmen, nachölen, schonen: je eine Zeile. Geholfen haben dann wieder Sie.",
        thema: "texte",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Schreiben Sie uns, was Sie Kunden an der Tür noch nachrufen.",
        betont: "noch nachrufen",
        zusatz:
          "Zwei, drei solcher Sätze reichen. Wir machen daraus eine Seite zum Nachlesen.",
        thema: "anfrage",
      },
    ],
  },
  "2026-12-25": {
    titel: "Wer sich bewirbt",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "POV",
        text: "Jemand mag seinen Job nicht mehr. Gesucht wird nicht am Montag, sondern heute.",
        betont: "sondern heute",
        zusatz:
          "In den freien Tagen ist Zeit zum Nachdenken. Und das Handy liegt daneben.",
        thema: "eindruck",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Ihre Seite spricht nur mit Kunden. Für Bewerber steht dort nichts.",
        betont: "steht dort nichts",
        zusatz:
          "Wer nicht sieht, wie es bei Ihnen zugeht, bewirbt sich dort, wo er es sieht.",
        thema: "texte",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Eine Seite „Arbeiten bei uns“ ist schnell geschrieben.",
        betont: "schnell geschrieben",
        zusatz:
          "Wer im Team ist, wie der Tag abläuft, an wen man schreibt. Mehr braucht es nicht.",
        thema: "vertrauen",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Erzählen Sie uns, wen Sie gerade suchen.",
        betont: "gerade suchen",
        zusatz:
          "Daraus wird die Seite, auf die Sie beim nächsten Gespräch verweisen können.",
        thema: "anfrage",
      },
    ],
  },
  "2026-12-26": {
    titel: "Der Wechsel",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "Hand aufs Herz",
        text: "Unzufrieden seit Monaten. Und trotzdem bleibt man.",
        betont: "bleibt man",
        zusatz:
          "Wechseln heißt, jemanden zu verlassen. Das fällt oft schwerer, als neu zu wählen.",
        thema: "vertrauen",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Ihre Seite sagt, warum man kommen soll. Nicht, wie man wechselt.",
        betont: "wie man wechselt",
        zusatz:
          "Unterlagen, Kündigung, schlechtes Gewissen: Daran scheitert es leise.",
        thema: "texte",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Eine Überschrift „Sie wechseln zu uns?“ nimmt die Hürde.",
        betont: "nimmt die Hürde",
        zusatz:
          "Was man mitbringt, was Sie übernehmen, und dass niemand sich erklären muss.",
        thema: "eindruck",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Erzählen Sie uns, was ein Wechsel zu Ihnen bedeutet.",
        betont: "ein Wechsel",
        zusatz:
          "Zwei, drei Sätze. Daraus wird der Absatz für alle, die noch zögern.",
        thema: "anfrage",
      },
    ],
  },
  "2026-12-27": {
    titel: "Wer hat die Schlüssel",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "Hand aufs Herz",
        text: "Ihren Laden schließen Sie selbst auf. Ihre Website nicht.",
        betont: "Ihre Website nicht",
        zusatz:
          "Adresse, Server, Postfach, Profil: Wissen Sie, bei wem die Zugänge liegen?",
        thema: "vertrauen",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Die Zugänge liegen bei jemandem, der nicht mehr antwortet.",
        betont: "nicht mehr antwortet",
        zusatz:
          "Dann steht die Seite still, und niemand kann auch nur die Öffnungszeiten ändern.",
        thema: "pflege",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Eine Liste auf einem Blatt beendet das Rätselraten.",
        betont: "beendet das Rätselraten",
        zusatz:
          "Adresse, Hosting, Postfach, Profil: wo es liegt, auf wessen Namen, wer zahlt.",
        thema: "pflege",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Schicken Sie uns, was Sie haben. Wir sagen, was fehlt.",
        betont: "was fehlt",
        zusatz:
          "Oft genügt eine alte Rechnung, um zu finden, wo Ihre Website wirklich liegt.",
        thema: "anfrage",
      },
    ],
  },
  "2026-12-28": {
    titel: "Nach getaner Arbeit",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "POV",
        text: "Der Kunde ist zufrieden und sagt es. Dann steigt er ins Auto.",
        betont: "ins Auto",
        zusatz:
          "Der schönste Satz des Tages, und er steht nirgends. Nur Sie haben ihn gehört.",
        thema: "vertrauen",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Später fragt jemand nach einer Empfehlung. Der Satz ist weg.",
        betont: "ist weg",
        zusatz:
          "Zufriedenheit verfällt leise. Aufgeschrieben hätte sie noch Jahre gewirkt.",
        thema: "eindruck",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Die beste Zeit für die Bitte um ein paar Zeilen ist sofort.",
        betont: "ist sofort",
        zusatz:
          "Eine Seite „Was Kunden sagen“, ein Link auf der Rechnung. Mehr braucht es nicht.",
        thema: "pflege",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Erzählen Sie uns, was Kunden Ihnen zum Abschied sagen.",
        betont: "zum Abschied sagen",
        zusatz:
          "Daraus bauen wir die Stelle, an der künftig andere es lesen können.",
        thema: "anfrage",
      },
    ],
  },
  "2026-12-29": {
    titel: "Was es kostet",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "POV",
        text: "Schöne Bilder, gute Texte. Und dann die Suche nach dem Preis.",
        betont: "nach dem Preis",
        zusatz: "Er scrollt zweimal durch, findet nichts und schließt den Tab.",
        thema: "eindruck",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Wo kein Preis steht, denkt sich jeder seinen eigenen.",
        betont: "seinen eigenen",
        zusatz:
          "Meist einen zu hohen. Wer glaubt, es nicht zahlen zu können, fragt gar nicht erst.",
        thema: "vertrauen",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Eine Spanne reicht. Ab wann, bis ungefähr, wovon es abhängt.",
        betont: "wovon es abhängt",
        zusatz:
          "Das ist kein Angebot, nur eine Orientierung. Sie sortiert, wer überhaupt anruft.",
        thema: "texte",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Sagen Sie uns, was Ihre häufigste Arbeit ungefähr kostet.",
        betont: "ungefähr kostet",
        zusatz:
          "Wir machen daraus eine Zeile, die Zweifel nimmt und trotzdem Luft lässt.",
        thema: "anfrage",
      },
    ],
  },
  "2026-12-31": {
    titel: "Jede Seite ein Eingang",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "POV",
        text: "Er kommt nicht über die Startseite herein, sondern mitten hinein.",
        betont: "mitten hinein",
        zusatz:
          "Gesucht wurde eine Leistung, gefunden eine Unterseite. Die Startseite sieht er nie.",
        thema: "eindruck",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Auf der Unterseite steht nicht, wer Sie sind und wo Sie arbeiten.",
        betont: "wo Sie arbeiten",
        zusatz:
          "Er weiß nach dem Lesen, was Sie können, aber nicht, ob Sie zu ihm fahren.",
        thema: "texte",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Jede Seite trägt Namen, Ort und eine Nummer zum Antippen.",
        betont: "zum Antippen",
        zusatz:
          "Oben oder unten, das ist gleich. Nur fehlen darf es auf keiner Seite.",
        thema: "handy",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Schicken Sie uns die Adresse Ihrer Seite, wir sehen sie durch.",
        betont: "sehen sie durch",
        zusatz:
          "Kostenlos, und wir fangen bei den Unterseiten an, nicht bei der Startseite.",
        thema: "anfrage",
      },
    ],
  },
  "2027-01-01": {
    titel: "Die zweite Meinung",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "POV",
        text: "Sie sind wieder weg. Jetzt wird Ihr Name neben den anderen gelegt.",
        betont: "neben den anderen",
        zusatz:
          "Nicht der Besuch entscheidet, sondern das, was danach zu finden ist.",
        thema: "vertrauen",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Im Vergleich gewinnt selten der Bessere. Meist der Erklärte.",
        betont: "der Erklärte",
        zusatz:
          "Wer nicht sagt, was in seinem Preis steckt, sieht nur teurer aus.",
        thema: "texte",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Eine Liste, was enthalten ist, vergleicht sich von selbst.",
        betont: "von selbst",
        zusatz:
          "Anfahrt, Material, Entsorgung, Nacharbeit. Vier Zeilen, die das Angebot tragen.",
        thema: "eindruck",
      },
      {
        rolle: "einladung",
        kicker: "Merken",
        text: "Sagen Sie uns, was in Ihrem Angebot immer enthalten ist.",
        betont: "immer enthalten ist",
        zusatz:
          "Daraus wird die Liste, die neben jedem fremden Angebot für Sie spricht.",
        thema: "anfrage",
      },
    ],
  },
  "2027-01-02": {
    titel: "Die geliehene Adresse",
    folien: [
      {
        rolle: "aufhaenger",
        kicker: "POV",
        text: "Ihr Schild ist beschriftet, Ihr Wagen auch. Die Mailadresse nicht.",
        betont: "Mailadresse nicht",
        zusatz:
          "Das Erste, was ein neuer Kunde von Ihnen abtippt, gehört jemand anderem.",
        thema: "eindruck",
      },
      {
        rolle: "problem",
        kicker: "Red Flag",
        text: "Eine geliehene Adresse lässt jeden Betrieb gleich aussehen.",
        betont: "gleich aussehen",
        zusatz:
          "Sie sagt nichts über Ihre Arbeit. Gelesen wird sie trotzdem als Erstes.",
        thema: "vertrauen",
      },
      {
        rolle: "loesung",
        kicker: "Green Flag",
        text: "Eine Adresse mit dem Namen des Betriebs wirkt wie ein Schild.",
        betont: "wie ein Schild",
        zusatz:
          "Sie kostet wenig und bleibt, auch wenn der Anbieter einmal wechselt.",
        thema: "pflege",
      },
      {
        rolle: "einladung",
        kicker: "Kurz gesagt",
        text: "Sagen Sie uns, wie Ihre Adresse heute geschrieben wird.",
        betont: "heute geschrieben wird",
        zusatz:
          "Wir sehen nach, was daran hängt, und sagen, was sich ändern ließe.",
        thema: "anfrage",
      },
    ],
  },
};

/** Die Serie des Tages (yyyy-mm-dd) oder null, wenn es keine gibt. */
export function serieFuer(
  datum: string,
  serien: Readonly<Record<string, StorySerie>> = SERIEN_AKTUELL,
): StorySerie | null {
  return serien[datum] ?? null;
}

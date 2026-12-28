import type { LangPack } from '../types';
import { demoNums } from './util';

const n = demoNums('de');

/** Deutsch. Die Angaben beschränken sich auf das, was die genannten Quellen sagen; die Beispiele rechnen in Yen (¥) und runden auf ¥100 auf. */
export const PACK: LangPack = {
  ui: {
    brand: 'Kanji Warikan', crumbHome: 'Kanji Warikan', crumbCol: 'Artikel', crumbLabel: 'Brotkrumennavigation',
    tips: 'Gut zu wissen', faq: 'Häufige Fragen', src: 'Quellen', more: 'Verwandte Artikel', use: 'Rechner öffnen', all: 'Alle Artikel', read: 'Artikel lesen',
    checked: (d) => `Geprüft am ${d}. Zahlen und Regeln können sich ändern. Bei Steuer- oder Rechtsfragen fragen Sie bitte zusätzlich eine Fachperson oder eine offizielle Quelle. Die Diagramme wurden für diese Seite erstellt.`,
    idxTitle: 'Ratgeber für Organisatoren von Veranstaltungen', idxDesc: 'Ratgeber für Organisatoren: gestaffelte Aufteilung der Rechnung, Faktoren für Vorgesetzte, wie in verschiedenen Ländern bezahlt wird, der Ursprung von „going Dutch“ und mehr. Mit Quellen.',
    idxLead: 'Die Quellen stehen am Ende jedes Artikels. Es sind Beispiele, keine Regeln: Entscheiden Sie gemeinsam in der Gruppe. Die Beispiele rechnen in japanischen Yen (¥), weil die Seite in Japan entstanden ist.',
    faqTitle: 'Häufige Fragen: Rechnung teilen und Geld einsammeln', faqDesc: 'Antworten auf häufige Fragen zum Teilen der Rechnung, zum Einsammeln des Geldes und zum Runden sowie zur Nutzung von Kanji Warikan. Mit Quellen in jedem Artikel.',
    faqLead: 'Häufige Fragen von Organisatoren zum Teilen der Rechnung und zum Einsammeln des Geldes. Einzelheiten stehen in den Artikeln.', faqTool: 'Über dieses Werkzeug', faqBy: 'Fragen aus den einzelnen Artikeln',
    related: 'Verwandt', footer: 'Artikel und häufige Fragen',
  },
  toolFaq: [
    { q: 'Ist Kanji Warikan kostenlos?', a: 'Ja, es ist kostenlos.' },
    { q: 'Was kann es berechnen?', a: 'Es berechnet die gestaffelte Aufteilung der Rechnung, bei der jede Person einen anderen Betrag zahlt. Es unterstützt einen Rabatt für den Organisator und das Aufrunden auf eine Einheit Ihrer Wahl.' },
    { q: 'Kann ich das Ergebnis so übernehmen?', a: 'Es zeigt nur ein Beispiel für eine Aufteilung. Einigen Sie sich in der Gruppe auf den Rabatt und darauf, was mit übrigem Geld geschieht.' },
  ],
  links: [['keisha-warikan', 'So teilen Sie die Rechnung gestaffelt auf'], ['kanji-shukin-tips', 'Fünf Tipps zum Einsammeln'], ['kaihi-takasugi', 'Ist der Beitrag zu hoch?'], ['sekai-warikan', 'Wie weltweit bezahlt wird']],
  dict: {
    warnMore: 'Ist der Beitrag zu hoch?',
    nav: { guide: 'Anleitung', calc: 'So funktioniert es' },
    guidePage: {
      title: 'Anleitung | Kanji Warikan', description: 'Schritt-für-Schritt-Anleitung für den Rechner für Organisatoren, erklärt am echten Bildschirm.',
      h1: 'Anleitung', lead: 'Der rote Rahmen zeigt, wo der jeweilige Schritt gilt. Tippen Sie auf einen Bereich oder drücken Sie „Weiter“, um alle Schritte durchzugehen.',
      pins: ['Geben Sie die Gesamtkosten ein. „Runden auf“ legt die Einheit fest, auf die die Beträge gerundet werden.', 'Stellen Sie mit + und − die Gesamtzahl der Personen (inklusive Organisatoren) und die Zahl der Organisatoren ein.', 'Wählen Sie den Überschuss, den die Organisatoren möchten: pro Organisator oder für alle Organisatoren zusammen.', 'Wählen Sie einen Rabatt für den Organisator: 30 %, die Hälfte, kostenlos oder einen beliebigen Prozentsatz. Erneut tippen hebt ihn auf.', 'Drücken Sie „Berechnen“, um das Ergebnis zu sehen.', 'Sie sehen, was Gäste und Organisatoren zahlen, die eingesammelte Summe und den Überschuss. Höhere Beträge zeigen einen kleinen Hinweis.'],
      tryIt: 'Rechner öffnen', done: '✓ Das waren alle Schritte', nav: ['Schritt ', '◀ Zurück', 'Weiter ▶'],
    },
    calcPage: {
      title: 'So funktioniert es | Kanji Warikan', description: 'Wie Kanji Warikan den Anteil jeder Person bestimmt, erklärt mit Diagrammen und einem Beispiel.',
      h1: 'So funktioniert es', lead: 'Wir suchen den kleinsten Gästebetrag, mit dem die benötigte Summe zusammenkommt.',
      stepsH: 'Vier Schritte',
      steps: ['Benötigte Summe festlegen\nKosten + gewünschter Überschuss', 'Gästebetrag erhöhen\num jeweils eine Rundungseinheit', 'Betrag des Organisators bestimmen\nGästebetrag × (1 − Rabatt)\nabgerundet', 'Den ersten Gästebetrag nehmen,\nmit dem genug zusammenkommt'],
      legend: { cost: 'Kosten', profit: 'Überschuss', guest: 'Gästebetrag', org: 'Betrag des Organisators' },
      exH: 'Beispiel', exIntro: `Kosten ${n.E}, 10 Personen (1 Organisator), Organisator zahlt nichts, Überschuss ${n.P}`,
      barCaption: 'Eingesammelte Summe = Kosten + Überschuss',
      exRows: [`Benötigt: ${n.E} + ${n.P} = ${n.need}`, `9 Gäste × ${n.prev} = ${n.prevSum} → reicht nicht`, `9 Gäste × ${n.g} = ${n.gSum} → reicht!`, `Der Organisator zahlt ${n.f(0)}. Überschuss = ${n.gSum} − ${n.E} = ${n.profit}`],
      noteH: 'Gut zu wissen', notes: ['Die Kosten sind immer vollständig gedeckt.', 'Weil die Beträge auf die gewählte Einheit gerundet werden, kann der Überschuss etwas höher ausfallen als eingegeben.'],
    },
  },
  fig: {
    keisha: ['Balkendiagramm für 10 Personen: 2 Organisatoren zahlen je ¥1.700, die anderen 8 je ¥3.400.', '¥30.000 für 10 Personen, 2 Organisatoren zum halben Preis (auf ¥100 aufgerundet).', 'Betrag pro Person (¥30.000 / 10 Personen)', 'Org.', '2 Organisatoren = halb / die anderen 8 = gleich'],
    shukin: ['¥10.000 durch 3 Personen: abgerundet ¥3.333 (¥1 fehlt); aufgerundet ¥3.334 (¥2 zu viel).', '¥10.000 ÷ 3 = ¥3.333,33… Legen Sie vorher fest, wie mit dem Rest umgegangen wird.', '¥10.000 ÷ 3 Personen: der Rest', 'Abrunden', '¥3.333 × 3', '= ¥9.999 (¥1 fehlt)', '→ der Organisator legt ¥1 aus', 'Aufrunden', '¥3.334 × 3', '= ¥10.002 (¥2 zu viel)', '→ behalten / nächstes Mal'],
    joshi: ['Umfrage dazu, wie Kosten von Firmenfeiern bezahlt werden: gleichmäßig geteilt 37 %, auf Firmenkosten 27 %, die ältere Person zahlt 21 %.', 'Wie eine Firmenfeier bezahlt wird (eine Umfrage von Basement Ups; der Artikel nennt kein Datum).', 'Wie wird eine Firmenfeier bezahlt?', 'Gleichmäßig geteilt', 'Auf Firmenkosten', 'Die ältere Person zahlt'],
    world: ['Wie vier Länder mit der Rechnung umgehen. Korea: meist zahlt die ranghöhere Person. China: der Gastgeber zahlt. Deutschland: Trinkgeld ist freiwillig, Aufrunden ist üblich. USA: das Trinkgeld kommt obendrauf.', 'Es hängt von Land, Generation und Anlass ab. Das sind nur Tendenzen.', 'Korea', 'Ältere / Gastgeber zahlen', 'Junge teilen öfter', 'China', 'Meist zahlt der Gastgeber', 'Teilen: unter engen Freunden', 'Deutschland', 'Trinkgeld ist freiwillig', 'Aufrunden ist üblich', 'USA', 'Trinkgeld kommt zur Rechnung dazu', 'Prüfen, ob es schon enthalten ist'],
    dutch: ['Zwei Theorien im Vergleich. Für die Beleidigungstheorie aus den englisch-niederländischen Kriegen wurde kein Beleg gefunden; ein Ursprung im amerikanischen Slang des 19. Jahrhunderts gilt als wahrscheinlicher.', '„Dutch treat“ ist erstmals 1873 belegt, „go Dutch“ 1914.', 'Die verbreitete Geschichte', 'Eine Beleidigung aus den', 'englisch-niederländischen Kriegen', '→ kein Beleg gefunden', 'Die wahrscheinlichere Ansicht', 'Amerikanischer Slang des 19. Jh.', 'Erstmals in einer Zeitung von 1873', '→ Bedeutung von „Dutch“ umstritten'],
    history: ['Zeitleiste: „kakushutsu“ in der späten Muromachi-Zeit, „warimae“ 1737, „warimae kanjo“ 1867, „warikan“ 1925.', 'Die Jahre sind die ältesten bestätigten Belege in einem großen japanischen Wörterbuch, nicht unbedingt der Beginn des Gebrauchs.', '16. Jh.', 'kakushutsu', '1737', 'warimae', '1867', 'warimae kanjo', '1925', 'warikan', '„Warikan“ ist die Kurzform von „warimae kanjo“'],
    nomanai: ['Drei Wege: alle zahlen gleich viel, wer nicht trinkt zahlt etwas weniger, oder die Getränke werden getrennt abgerechnet.', 'Es gibt nicht die eine richtige Antwort. Legen Sie es vorher fest und schreiben Sie es in die Einladung.', 'Für alle gleich', 'Einfach', 'kann aber Unmut erzeugen', 'Günstiger für Nichttrinker', '¥500–1.000 weniger', 'Vorher ankündigen', 'Getränke getrennt', 'Jeder zahlt, was er trinkt', 'Mehr Aufwand'],
    alcohol: ['Beispiele für reinen Alkohol: 500 ml Bier mit 5 % sind 20 g, 350 ml Chuhai mit 7 % sind 19,6 g, 500 ml Chuhai mit 7 % sind 28 g und ein Go (180 ml) Sake mit 15 % sind 21,6 g.', 'Formel: Volumen (ml) × Alkoholgehalt ÷ 100 × 0,8. Der Gehalt unterscheidet sich je nach Produkt.', 'Reiner Alkohol in üblichen Getränken', 'Bier 5 % 500 ml', 'Chuhai-Dose 7 % 350 ml', 'Chuhai-Dose 7 % 500 ml', 'Sake 15 % 1 Go (180 ml)'],
  },
  extra: {
    'keisha-warikan#1': ['Die vier Schritte einer gestaffelten Aufteilung.', 'Die Schritte sind immer gleich. Ändert sich die Personenzahl, wiederholen Sie sie einfach der Reihe nach.', 'So wird gerechnet', 'Gesamtkosten festlegen', 'Rabatt des Organisators festlegen', 'Fehlbetrag auf die anderen verteilen', 'Auf ¥100 aufrunden, um Wechselgeld zu sparen'],
    'keisha-warikan#2': ['Rechenbeispiel: ¥30.000, 10 Personen, 2 Organisatoren zum halben Preis.', 'Die anderen 8 zahlen ¥3.400, die Organisatoren ¥1.700. Es kommen ¥600 mehr zusammen.', 'Rechenbeispiel (¥30.000, 10 Personen)', 'Basis: ¥30.000 ÷ 10 = ¥3.000', 'Organisatoren zur Hälfte: ¥1.500 × 2 = ¥3.000', 'Rest: ¥30.000 − ¥3.000 = ¥27.000', '¥27.000 ÷ 8 = ¥3.375 → ¥3.400', 'Summe: 3.400×8 + 1.700×2 = ¥30.600'],
    'kanji-shukin-tips#1': ['Vergleich verschiedener Umgangsweisen mit dem Rest, wenn ¥10.000 durch drei geteilt werden.', 'Dieselben ¥10.000 lassen je nach Regel einen anderen Fehl- oder Mehrbetrag.', '¥10.000 durch drei teilen', '¥10.000 ÷ 3 = ¥3.333,33…', 'Abrunden: ¥3.333 × 3 = ¥9.999 (¥1 fehlt)', 'Aufrunden: ¥3.334 × 3 = ¥10.002 (¥2 zu viel)', 'Auf ¥100: ¥3.400 × 3 = ¥10.200 (¥200 zu viel)'],
    'kanji-shukin-tips#2': ['Ein Ablauf beim Einsammeln, bei dem niemand für alle vorstreckt.', 'Geben Sie zuerst den Betrag bekannt und halten Sie alles fest, damit es später keinen Ärger gibt.', 'Ein Ablauf ohne Vorstrecken für alle', 'Bei der Reservierung fragen, ob getrennt gezahlt werden kann', 'Betrag und Zahlungsweise zuerst bekanntgeben', 'Am Tag selbst oder vorab einsammeln', 'Festhalten, wer wie viel bezahlt hat'],
    'joshi-futan#1': ['Umfrage dazu, wie Kosten von Firmenfeiern bezahlt werden: gleichmäßig geteilt 37 %, auf Firmenkosten 27 %, Ältere zahlen 21 %.', 'Umfrage von Basement Ups (laut dem zitierten Artikel).', 'Wer bezahlt Firmenfeiern?', 'Rechnung teilen', 'Firmenkosten', 'Ältere zahlen'],
    'joshi-futan#2': ['Rechenbeispiel mit Faktoren: Vorgesetzte ×1,5, Juniors ×0,8, Organisatoren ×0,5.', 'Weil durch die Summe der Faktoren geteilt wird, funktionieren dieselben Schritte bei jeder Personenzahl.', 'Rechenbeispiel (¥30.000, 10 Personen)', 'Summe: 2×1,5 + 6×0,8 + 2×0,5 = 8,8', 'Basis: ¥30.000 ÷ 8,8 ≈ ¥3.409', 'Vorgesetzte (×1,5) ≈ ¥5.114 → ¥5.200', 'Juniors (×0,8) ≈ ¥2.727 → ¥2.800', 'Organisatoren (×0,5) ≈ ¥1.705 → ¥1.800', 'Summe: 10.400 + 16.800 + 3.600 = ¥30.800'],
    'sekai-warikan#1': ['Überblick darüber, wie in verschiedenen Ländern bezahlt wird.', 'Nur allgemeine Tendenzen. Auch innerhalb eines Landes hängt es von Generation und Situation ab.', 'Wie meist bezahlt wird', 'Korea: Ältere oder Gastgeber zahlen (Junge teilen auch)', 'China: wer eingeladen hat (der Gastgeber) zahlt', 'Deutschland: Trinkgeld freiwillig; die Rechnung wird aufgerundet', 'USA: das Trinkgeld kommt zum Essen dazu'],
    'sekai-warikan#2': ['Rechenbeispiel: eine US-Rechnung mit Trinkgeld durch vier teilen.', 'Die 18 % Trinkgeld sind nur ein Beispiel; die tatsächlichen Sätze sind je nach Ort verschieden.', 'Teilen mit Trinkgeld (4 Personen, $100)', 'Essen: $100', 'Trinkgeld (z. B. 18 %): $100 × 0,18 = $18', 'Summe: $100 + $18 = $118', 'Pro Person: $118 ÷ 4 = $29,50'],
    'going-dutch#1': ['Zeitleiste des Ausdrucks „Dutch“.', 'Die Theorie mit den Kriegen des 17. Jahrhunderts ist eine verbreitete Geschichte ohne Beleg.', 'Zeitleiste von „Dutch“', '17. Jh.: aus den englisch-niederländischen Kriegen? (kein Beleg)', '1873: erstes „Dutch treat“ (US-Zeitung)', '1914: „go Dutch“ belegt', 'Heute: auch „split the bill“ ist üblich'],
    'warikan-rekishi#1': ['Jahre vom ersten Beleg jedes Wortes bis 2026.', 'Gezählt ab dem Jahr des ersten Gebrauchs laut Wörterbuch; die Wörter können älter sein.', 'Wie „alt“ die Wörter sind (bis 2026)', 'Warimae: 2026 − 1737 = 289 Jahre', 'Warimae-kanjō: 2026 − 1867 = 159 Jahre', 'Warikan: 2026 − 1925 = 101 Jahre'],
    'nomanai-hito#1': ['Rechenbeispiel: ¥1.000 weniger für Nichttrinker.', 'Der Rabatt wird auf die Trinkenden verteilt.', 'Rechenbeispiel (Menü für ¥5.000, 12 Personen)', 'Rabatt: ¥1.000 × 3 = ¥3.000', 'Aufschlag pro Trinkendem: ¥3.000 ÷ 9 ≈ ¥333', 'Trinkende: 5.000 + 333 = ¥5.333 → ¥5.400', 'Nichttrinker: 5.000 − 1.000 = ¥4.000', 'Summe: 5.400×9 + 4.000×3 = ¥60.600'],
    'jun-arukoru#1': ['Reiner Alkohol, mit der Formel berechnet.', 'Formel: ml × Gehalt (%) ÷ 100 × 0,8. Den Gehalt finden Sie auf dem Etikett.', 'Anwendung der Formel', 'Bier 5 % 500 ml: 500×5÷100×0,8 = 20 g', 'Chuhai 7 % 350 ml: 350×7÷100×0,8 = 19,6 g', 'Chuhai 7 % 500 ml: 500×7÷100×0,8 = 28 g', 'Sake 15 % 180 ml: 180×15÷100×0,8 = 21,6 g'],
    'jun-arukoru#2': ['Vorbereitungen, damit auch Nichttrinker unbeschwert dabei sein können.', 'Niemanden zum Trinken zu drängen steht an erster Stelle.', 'Nichttrinker entspannt dabeihaben', 'In der Einladung „alkoholfreie Getränke vorhanden“ schreiben', 'Beim Platznehmen zuerst nach den Getränkewünschen fragen', 'Niemanden zum Trinken drängen oder ungefragt nachschenken', 'Einen Nichttrinker-Rabatt vorher festlegen'],
    'kousei-haibun#0': ['D’Hondt-Beispiel: 6 Sitze auf 4 Parteien.', 'Teilen Sie die Stimmen durch 1, 2, 3 … und nehmen Sie die 6 größten Ergebnisse.', 'D’Hondt-Beispiel (6 Sitze)', 'A 10.000: 10.000 / 5.000 / 3.333 / 2.500 → 4 Sitze', 'B 4.500: 4.500 / (2.250) → 1 Sitz', 'C 3.000: 3.000 / (1.500) → 1 Sitz', 'D 1.000: (1.000) → 0 Sitze', 'Die sechs größten: 10.000, 5.000, 4.500, 3.333, 3.000, 2.500'],
    'kousei-haibun#1': ['Die Schritte des D’Hondt-Verfahrens.', 'Wer die Schritte befolgt, kommt immer zum selben Ergebnis.', 'D’Hondt in vier Schritten', 'Die Zahl jeder Gruppe durch 1, 2, 3 … teilen', 'Alle Ergebnisse der Größe nach ordnen', 'Von oben so viele nehmen, wie zu verteilen sind', 'Die Anzahl je Gruppe ist ihr Anteil'],
    'kousei-haibun#2': ['Rechenbeispiel: 10 Preise für 3 Abteilungen (12, 7 und 3 Personen).', 'Hier ergeben D’Hondt und das Verfahren des größten Rests beide 6, 3 und 1.', '10 Preise (A 12, B 7, C 3 Personen)', 'D’Hondt A: 12, 6, 4, 3, 2,4, 2 → 6', 'D’Hondt B: 7, 3,5, 2,33 → 3 / C: 3 → 1', 'Größter Rest: 22 ÷ 10 = 2,2 Personen pro Preis', 'A 5,45 / B 3,18 / C 1,36 → 5, 3, 1', 'Letzter Preis an A (größter Bruchteil ,45) → 6, 3, 1'],
    'kaihi-takasugi#0': ['Vergleich, das Wievielfache des Basispreises jeder Gast zahlt, wenn sich der Überschuss ändert.', 'Beispiel: ¥30.000, 10 Personen (1 Organisator). Ab 1,2 erscheint ein Hinweis.', 'Das Wievielfache des Basispreises?', 'Alle gleich', 'Org. frei, Überschuss ¥0', 'Org. frei, Überschuss ¥3.000', 'Org. frei, Überschuss ¥6.000'],
    'kaihi-takasugi#1': ['Beispiel für Basispreis und Vielfaches.', 'Bei ¥3.000 Überschuss zahlen die Gäste etwa das 1,23-Fache des Basispreises.', 'Rechenbeispiel (¥30.000, 10 Personen, Organisator frei)', 'Basispreis: 30.000 ÷ 10 = ¥3.000', '¥3.000 Überschuss: ¥33.000 auf 9 verteilen', '33.000 ÷ 9 = ¥3.667 → ¥3.700', 'Vielfaches: 3.700 ÷ 3.000 ≈ 1,23', 'Über 1,2, daher erscheint ein Hinweis'],
    'kaihi-takasugi#2': ['Was in die Einladung gehört.', 'Einen Betrag nimmt man leichter an, wenn man den Grund kennt.', 'Was in die Einladung gehört', 'Gesamtkosten und Personenzahl nennen', 'Den Rabatt des Organisators erwähnen, falls es einen gibt', 'Die Rundungseinheit erwähnen (z. B. ¥100)', 'Bei Überschuss sagen, wofür er gedacht ist'],
  },
  articles: [
    {
      slug: 'keisha-warikan',
      title: 'So teilen Sie die Rechnung gestaffelt auf: Organisatorrabatt und Runden, mit Beispielen',
      description: 'Was die gestaffelte Aufteilung („keisha warikan“) ist, wie man sie Schritt für Schritt mit echten Zahlen berechnet, was mit dem Rest vom Runden geschieht und wie alt das Wort „warikan“ ist.',
      lead: 'Bei einer gestaffelten Aufteilung zahlen die Personen unterschiedliche Beträge. Am häufigsten bekommt der Organisator (der „Kanji“) einen Rabatt.',
      sections: [
        { h: 'Was ist eine gestaffelte Aufteilung?', p: [
          'Bei einer gewöhnlichen Aufteilung zahlen alle gleich viel. Bei einer gestaffelten hängt der Betrag von Rolle oder Position ab. Zum Beispiel zahlt der Organisator, der den Raum gebucht und das Geld eingesammelt hat, weniger.',
          'Es gibt keine feste Regel. „Der Organisator zahlt die Hälfte“ oder „der Chef zahlt das 1,5-Fache“ sind typische Fälle, aber einigen Sie sich auf etwas, womit alle gut leben können.',
        ] },
        { h: 'Die Schritte', p: [
          '(1) Gesamtkosten festlegen. (2) Rabatt des Organisators festlegen. (3) Den durch den Rabatt entstehenden Fehlbetrag auf die übrigen Teilnehmenden verteilen. (4) Auf ¥100 oder Ähnliches aufrunden, damit wenig Wechselgeld nötig ist.',
          'Schritt (3) ist der, bei dem die Handrechnung schiefgeht, weil das Ergebnis selten aufgeht. Ein Rechner vermeidet das.',
        ] },
        { h: 'Beispiel: ¥30.000, 10 Personen, 2 Organisatoren zum halben Preis', p: [
          'Der Basisbetrag ist ¥30.000 ÷ 10 = ¥3.000. Zahlen die 2 Organisatoren die Hälfte (¥1.500), tragen die beiden zusammen nur ¥3.000 bei. Die restlichen ¥27.000 müssen die anderen 8 Personen zahlen: je ¥3.375.',
          'Auf ¥100 aufgerundet zahlen die anderen 8 je ¥3.400 und die Organisatoren je ¥1.700 (die Hälfte, ebenso gerundet). Die Summe ist ¥3.400 × 8 + ¥1.700 × 2 = ¥30.600, also ¥600 mehr als die Kosten.',
          'Legen Sie vor dem Einsammeln fest, was mit diesen ¥600 geschieht: auf die nächste Veranstaltung übertragen oder beim Organisator lassen.',
        ] },
        { h: 'Worauf Sie achten sollten', p: [
          'Sagen Sie allen vor dem Einsammeln, dass es einen Rabatt gibt, und nennen Sie kurz den Grund; dann wird er leichter akzeptiert.',
          'Ist der Unterschied groß, empfinden manche ihn als unfair. Prüfen Sie nach dem Rabatt, das Wievielfache des Basisbetrags die anderen zahlen. Kanji Warikan zeigt dieses Verhältnis im Ergebnis an.',
        ] },
        { h: 'Unsere Rechnung: Wie viel mehr zahlen die anderen, wenn der Organisator die Hälfte oder nichts zahlt?', p: [
          'Wir haben mit dem Rechner dieser Seite einen Abend mit ¥4.000 pro Person (Gesamt = ¥4.000 × Personen) und 1 Organisator durchgerechnet, aufgerundet auf ¥100.',
          'Zahlt der Organisator die Hälfte, zahlten die anderen bei 4 Personen ¥4.600 (1,15×), bei 6 ¥4.400 (1,10×), bei 10 ¥4.300 (1,07×) und bei 20 ¥4.200 (1,05×). Ist der Organisator frei, waren es bei 4 ¥5.400 (1,35×), bei 6 ¥4.800 (1,20×), bei 10 ¥4.500 (1,13×) und bei 20 ¥4.300 (1,07×).',
          'Richtig spürbar wird der Unterschied in kleinen Gruppen. Ab 10 Personen kommen selbst bei einem freien Organisator nur etwa ¥500 pro Kopf dazu.'
        ] },
        { h: 'Unsere Faustregel: Über 1,2× den Rabatt ändern', p: [
          'In den Zahlen oben kommen die anderen bei einem freien Organisator auf das 1,2-Fache des Grundbetrags, sobald die Gruppe 6 Personen oder kleiner ist. Dann findet es auch mal jemand etwas teuer.',
          'Statt frei lieber halber Preis, oder die Rolle des Organisators auf 2 Personen verteilen. Wer beim Entscheiden auf das „Vielfache des Grundbetrags“ im Ergebnis schaut, hat es im Gespräch deutlich leichter.'
        ] },
      ],
      tips: [
        { h: '„Warikan“ ist die Kurzform von „warimae kanjo“', p: 'Wörterbücher sagen, „warikan“ sei eine Abkürzung von „warimae kanjo“. Die ersten im Nihon Kokugo Daijiten bestätigten Belege sollen von 1737 für „warimae“, 1867 für „warimae kanjo“ und 1925 für „warikan“ stammen. Das Wort ist also älter als die Showa-Zeit.' },
        { h: 'Legen Sie fest, wer den Rest bekommt, bevor er entsteht', p: 'Wenn das Aufrunden ein paar hundert Yen übrig lässt, beginnt die Frage „Wem gehört das?“. Ein Satz in der Zahlungsmitteilung — „der Rest geht an den Organisator“ oder „er wird aufs nächste Mal übertragen“ — verhindert Streit.' },
      ],
      faq: [
        { q: 'Ab wie vielen Personen kann ich gestaffelt aufteilen?', a: 'Ab 2 Personen. Je mehr Personen es sind, desto kleiner ist der Anteil am Rabatt, den jede Person trägt.' },
        { q: 'Wie hoch sollte der Rabatt für den Organisator sein?', a: 'Dafür gibt es keine Regel. Die Hälfte oder gratis sind übliche Beispiele, aber entscheiden Sie gemeinsam mit den Teilnehmenden.' },
        { q: 'Was mache ich mit dem Geld, das vom Aufrunden übrig bleibt?', a: 'Legen Sie es vor dem Einsammeln fest. Sie können es auf die nächste Veranstaltung übertragen oder dem Organisator lassen.' },
        { q: 'Kann man eine gestaffelte Aufteilung mit einer App oder einem Online-Tool rechnen?', a: 'Ja. In Kanji Warikan geben Sie Kosten, Personenzahl und den Rabatt des Organisators ein und sehen, was Gäste und Organisatoren zahlen, gerundet auf ¥100 oder ähnlich. Ohne Anmeldung.' },
      ],
      sources: ['MoneyForward: Ursprung von „warikan“ (nennt die Jahre des ersten Auftretens aus dem Nihon Kokugo Daijiten; auf Japanisch)'],
    },
    {
      slug: 'kanji-shukin-tips',
      title: 'Fünf Tipps, wie Sie als Organisator leichter Geld einsammeln: Runden und bargeldlos teilen',
      description: 'Fünf Tipps, um Reste, Wechselgeld und Vorschüsse aus eigener Tasche zu verringern. Mit den vier Wegen, Reste zu behandeln, und Umfrageergebnissen zum bargeldlosen Teilen.',
      lead: 'Das Einsammeln des Geldes bereitet Organisatoren am meisten Sorgen. Ein paar kleine Gewohnheiten können die Last erleichtern.',
      sections: [
        { h: '1. Die Rundungsregel zuerst festlegen', p: [
          'Reste lassen sich auf vier Arten behandeln: abrunden, aufrunden, der Organisator gleicht aus oder eine gestaffelte Aufteilung. ¥10.000 durch 3 Personen ergibt ¥3.333,33…: Abrunden (¥3.333) lässt ¥1 fehlen, Aufrunden (¥3.334) ergibt ¥2 zu viel.',
          'Der Unterschied beträgt nur ein paar bis ein paar hundert Yen, aber wenn vorher feststeht, wer ihn trägt und was mit dem Mehrbetrag geschieht, läuft das Einsammeln viel glatter.',
        ] },
        { h: '2. Auf ¥100 runden', p: [
          'Aufrunden auf ¥100 lässt kaum Wechselgeld übrig, aber ein paar hundert Yen bleiben über. Schreiben Sie in die Mitteilung, ob der Mehrbetrag auf die nächste Veranstaltung übertragen wird oder beim Organisator bleibt.',
        ] },
        { h: '3. Den Betrag vorher bekanntgeben', p: [
          'Wenn Sie den Betrag schon vor dem Tag nennen, können sich alle das Geld bereitlegen. Sammeln Sie bargeldlos ein, schicken Sie das Konto oder die Zahlungs-ID gleich mit.',
        ] },
        { h: '4. Vorschüsse verringern', p: [
          'Zahlt der Organisator alles vor, ist die Last groß, und er trägt auch das Risiko, falls das Geld nicht eingeht. Fragen Sie bei großen Gruppen schon bei der Reservierung im Restaurant, ob getrennt abgerechnet werden kann.',
        ] },
        { h: '5. Rechnen und Aufzeichnen einem Werkzeug überlassen', p: [
          'Gestaffelte Aufteilungen und Rabatte sind von Hand leicht falsch. Ein Rechner liefert schnell und richtig die Antworten. Wenn Sie auf „Meine Seite“ speichern, wer wie viel gezahlt hat, können Sie beim nächsten Mal nachsehen.',
        ] },
        { h: 'Unsere Rechnung: Wie stark wächst der Überschuss bei gröberem Runden?', p: [
          'Für eine Gruppe von 10 haben wir alle Kosten von ¥20.000 bis ¥60.000 in Schritten von ¥10 durchgerechnet (ohne Rabatt, aufgerundet). Im Schnitt blieben ¥45 bei einer Einheit von ¥10, ¥495 bei ¥100, ¥2.494 bei ¥500 und ¥4.994 bei ¥1.000 übrig.',
          'Bei 20 Personen waren es im Schnitt ¥995 bei ¥100 und ¥9.994 bei ¥1.000. Grob gilt: Der durchschnittliche Überschuss ist „Personen × Einheit ÷ 2“. Mit ¥1.000 ist das Wechselgeld einfach, aber es können fast ¥10.000 übrig bleiben – also vorher klären, wofür.'
        ] },
        { h: 'Ein kleiner Trick: Ein Betrag mit 500 am Ende braucht nur eine Münze Wechselgeld', p: [
          'Zahlen alle mit ¥1.000-Scheinen, brauchen ¥3.300 oder ¥4.300 je ¥700 Wechselgeld: 3 Münzen (eine zu ¥500 und zwei zu ¥100). ¥3.400 braucht 2. ¥3.500 oder ¥4.500 nur eine einzige ¥500-Münze.',
          'Für 10 Personen reichen dann 10 Münzen zu ¥500. Wenn das Budget etwas Luft hat, lohnt sich das Runden auf ¥500.'
        ] },
      ],
      tips: [
        { h: 'Bargeldloses Einsammeln ist noch eine Minderheitsgewohnheit', p: 'In einer Umfrage von Ateam aus dem Jahr 2022 (Personen ab 15 Jahren, 645 Antworten) hatten 25,4 % beim Übergeben des Geldes an den Einsammelnden bargeldlos bezahlt — etwa 1 von 4 Personen. Am häufigsten war die Einzelüberweisung per PayPay.' },
        { h: 'Die Ergebnisse hängen stark davon ab, wen man fragt', p: 'In einer Umfrage unter SoftBank-Beschäftigten von 2024 teilten fast 70 % die Rechnung per PayPay-Überweisung. Forbes JAPAN berichtete dagegen, „über 80 % zahlen noch bar“. Verschiedene Gruppen liefern verschiedene Ergebnisse; Sie können also nicht davon ausgehen, dass Ihre Gruppe bargeldlos zahlt. Lassen Sie beim Einsammeln Bargeld als Option zu.' },
      ],
      faq: [
        { q: 'Ist es besser, vorab oder am Tag selbst einzusammeln?', a: 'Bei einer großen Gruppe kann das Einsammeln vorab per Überweisung leichter sein. Bei einer kleinen Gruppe reicht der Tag selbst. Wählen Sie nach der Stimmung der Veranstaltung.' },
        { q: 'Was, wenn jemand nicht zahlt?', a: 'Bleiben Sie ruhig und melden Sie sich persönlich bei der Person. Es hilft, die Aufschlüsselung des Betrags zu zeigen.' },
        { q: 'Wie sammelt man das Geld am bequemsten ein?', a: 'Den Betrag vorher ankündigen und am Eingang kassieren, oder vorab per Bezahl-App schicken lassen. In beiden Fällen spart Runden auf ¥100 oder ähnlich Wechselgeld.' },
      ],
      sources: ['Ateam: Umfrage zum bargeldlosen Teilen (Juni 2022; auf Japanisch)', 'SoftBank News (29. Januar 2024; auf Japanisch)', 'Forbes JAPAN: „Über 80 % der Rechnungsteilungen sind noch bar“ (auf Japanisch)', 'Curythm: Umgang mit Resten, Vergleich von 4 Methoden (auf Japanisch)'],
    },
    {
      slug: 'joshi-futan',
      title: 'Vorgesetzte bei Firmenfeiern mehr zahlen lassen: das Verhältnis mit Faktoren festlegen',
      description: 'Wie man mit Faktoren entscheidet, wie viel mehr ein Vorgesetzter oder ein älterer Kollege bei einer Firmenfeier zahlt, mit Rechenbeispiel und Umfrageergebnissen dazu, wie solche Feiern bezahlt werden.',
      lead: 'Bei Firmenfeiern zahlen Vorgesetzte und Ältere oft mehr. Ein festes Verhältnis gibt es nicht; hier einige Überlegungen dazu.',
      sections: [
        { h: 'Es gibt keine feste Regel', p: [
          'Kein Gesetz und keine Regel sagt, wie viel mehr ein Vorgesetzter zahlen sollte. Entscheiden Sie nach den Gepflogenheiten von Firma und Abteilung, nach dem Betrag und danach, wie sich die Teilnehmenden fühlen.',
        ] },
        { h: 'Faktoren halten die Rechnung einfach, wenn sich die Personenzahl ändert', p: [
          '(1) Einen Basisbetrag festlegen. (2) Für jede Position festlegen, das Wievielfache des Basisbetrags sie zahlt. (3) Die Kosten durch die Summe der Faktoren teilen. Ändert sich die Personenzahl, wiederholen Sie einfach diese drei Schritte.',
          'Beispiel: ¥30.000, 10 Personen. 2 Vorgesetzte ×1,5, 6 Junior-Mitarbeitende ×0,8, 2 Organisatoren ×0,5. Die Faktoren ergeben zusammen 2×1,5 + 6×0,8 + 2×0,5 = 8,8. Der Basisbetrag ist ¥30.000 ÷ 8,8 ≈ ¥3.409.',
          'Vorgesetzte zahlen etwa ¥5.114, Juniors etwa ¥2.727 und Organisatoren etwa ¥1.705. Auf ¥100 aufgerundet: Vorgesetzte ¥5.200, Juniors ¥2.800, Organisatoren ¥1.800. Die Summe ist ¥10.400 + ¥16.800 + ¥3.600 = ¥30.800, also ¥800 mehr.',
        ] },
        { h: 'Übertreiben Sie die Faktoren nicht', p: [
          'Ist der Unterschied groß, wird die Feier zu einer, an der nur teilnimmt, wer es sich leisten kann. Mit etwa ×1,2–1,5 für Vorgesetzte lässt sich leichter nachjustieren. Das ist ein grober Richtwert, keine Regel.',
        ] },
        { h: 'Vorher Bescheid sagen', p: [
          'Erklären Sie Vorgesetzten wie Juniors vorab den Grund für die Beträge. Erst bei der Rechnung davon zu erfahren, macht es schwer, gern zu zahlen.',
        ] },
        { h: 'Unsere Rechnung: Der Chef zahlt 1,5× – die anderen sparen nur ¥200', p: [
          'Bei einem Essen für ¥40.000 mit 10 Personen und 1 Chef liegt die Basis bei ¥4.000 pro Kopf. Bei 1,5× zahlt der Chef ¥5.800 und die anderen ¥3.800; bei 2× sind es ¥7.300 und ¥3.700; bei 3× ¥10.000 und ¥3.400.',
          'Der Chef zahlt ¥1.800 mehr, aber jeder andere spart nur ¥200. Bei 5 Personen sind es ¥300, bei 20 nur ¥100. In großen Gruppen ist das Extra vom Chef eher eine Geste als eine Ersparnis – und so sollte man auch fragen.'
        ] },
        { h: 'Bedanken Sie sich für das, was es ermöglicht hat, nicht für den Betrag', p: [
          'Nur „danke, dass Sie mehr gezahlt haben“ klingt etwas förmlich. Etwas wie „dank Ihnen haben die Neuen nur ¥3.800 gezahlt, und die aus dem zweiten Jahr konnten entspannt mitkommen“ kommt viel besser an.',
          'Gut funktioniert es auch in 2 Schritten: ein paar Worte vom Organisator am Ende des Abends und eine Nachricht am nächsten Tag.'
        ] },
      ],
      tips: [
        { h: 'Am häufigsten werden Firmenfeiern zu gleichen Teilen bezahlt', p: 'In einer Umfrage von Basement Ups wurden die Kosten von Firmenfeiern so bezahlt: gleichmäßig geteilt 37 %, auf Firmenkosten 27 %, die ältere Person zahlt 21 % (der Artikel, der sie vorstellt, nennt kein Datum). „Der Chef zahlt für alle“ ist nicht das Hauptmuster.' },
        { h: 'Etwas über die Hälfte wünscht sich, dass der Vorgesetzte spendiert', p: 'In einer Umfrage von Mynavi News aus dem Jahr 2017 (303 Personen) sagten 57,8 %, sie würden sich wünschen, dass ihr Vorgesetzter sie einlädt, und 42,2 % sagten nein. Mehr als 4 von 10 erwarten es nicht. Auch wenn ein Vorgesetzter mehr zahlt, ist es angenehmer, wenn der Betrag so bleibt, dass man leicht „danke“ sagen kann.' },
      ],
      faq: [
        { q: 'Wie viel mehr zahlt ein Vorgesetzter üblicherweise?', a: 'Eine Standardzahl gibt es nicht. Es gibt Beispiele wie ×1,2–1,5, aber richten Sie sich nach den Gepflogenheiten Ihrer Firma.' },
        { q: 'Unterstützt Kanji Warikan Faktoren?', a: 'Kanji Warikan lässt Sie den Rabatt des Organisators und den Überschuss festlegen. Es zeigt außerdem, das Wievielfache des Basisbetrags die anderen zahlen.' },
        { q: 'Wie bitte ich den Chef, mehr zu zahlen?', a: 'Üblich ist, dass der Organisator vorher fragt: „Wäre es in Ordnung, wenn Sie diesmal etwas mehr übernehmen?“ Ein Vorschlag mit Faktor oder Betrag erleichtert die Entscheidung.' },
      ],
      sources: ['Financial Field: „Mein Untergebener wurde mein Chef …“ (Umfrage von Basement Ups; auf Japanisch)', 'Mynavi News: „Möchten Sie, dass Ihr Vorgesetzter Sie einlädt?“ (2017; auf Japanisch)'],
    },
    {
      slug: 'sekai-warikan',
      title: 'Wie die Rechnung weltweit geteilt wird: Korea, China, Deutschland und die USA',
      description: 'In Korea zahlt der Ältere, in China der Gastgeber, in Deutschland ist Trinkgeld freiwillig und Aufrunden üblich, in den USA kommt das Trinkgeld hinzu. Kulturelle Unterschiede beim Bezahlen, mit Quellen.',
      lead: 'Auch wenn das Teilen der Rechnung in Japan normal ist, gehen die Vorstellungen davon, „wer zahlt“, weltweit weit auseinander. Nützlich vor einer Geschäftsreise, einem Auslandsstudium oder einem Essen mit ausländischen Freunden.',
      sections: [
        { h: 'Korea: Ältere und Gastgeber zahlen meist, doch das ändert sich', p: [
          'Eine Firmenfeier heißt in Korea „hoesik“. Laut Korea JoongAng Daily ist es noch immer üblich, dass die ranghöhere Person oder der Gastgeber des Treffens (vor allem im Geschäftsleben) für alle zahlt.',
          'Junge Leute teilen die Rechnung dagegen zunehmend. Die Korea Times berichtet, dass die Generation Z dazu neigt, nur das zu zahlen, was jede Person bestellt hat, was auf ältere Generationen, die gewohnt sind, abwechselnd zu zahlen, kühl wirken kann.',
        ] },
        { h: 'China: Der Gastgeber zahlt; Teilen ist enger Beziehung vorbehalten', p: [
          'In China zahlt die einladende Person (der Gastgeber) rasch und ohne auf den Betrag zu achten, was Aufrichtigkeit zeigt. Manche Erklärungen sagen, das Teilen (AA) könne als berechnend gelten, sofern man nicht sehr eng befreundet ist.',
          'Unter Freunden ist es auch üblich, sich abwechselnd einzuladen. In Städten wie Peking und Shanghai teilen junge Leute die Rechnung durchaus, unterstützt von den Teilen-Funktionen der Zahlungs-Apps. Die Unterschiede nach Stadt und Generation sind aber groß, daher ist es sicherer, nicht zu verallgemeinern.',
        ] },
        { h: 'Deutschland: Trinkgeld ist freiwillig; Aufrunden ist üblich', p: [
          'Die offiziellen Touristeninformationen Berlins sagen, Trinkgeld sei freiwillig — ein Brauch, keine Pflicht. Restaurants schlagen normalerweise keine Servicegebühr auf die Rechnung auf, daher ist es in einfachen Restaurants und Cafés üblich, auf den nächsten Betrag aufzurunden.',
        ] },
        { h: 'USA: Das Trinkgeld kommt zum Essen dazu', p: [
          'In amerikanischen Restaurants wird das Trinkgeld zum Preis des Essens addiert. Vielerorts können Sie den Trinkgeldsatz auf dem Zahlungsbildschirm wählen. „Gratuity“ oder „service charge“ können bereits in der Rechnung enthalten sein; prüfen Sie das also.',
          'Legen Sie beim Teilen vorher fest, ob das Trinkgeld gleichmäßig oder im Verhältnis zu dem verteilt wird, was jede Person gegessen hat.',
        ] },
        { h: 'Unsere Rechnung: ein Essen für ¥48.000 für 8 Personen, bezahlt wie in 4 Ländern', p: [
          'Gleich aufgeteilt, wie in Japan üblich, sind es ¥6.000 pro Person. Mit 18 % Trinkgeld wie in einem US-Restaurant steigt die Summe auf ¥56.640, also ¥7.080 pro Kopf; bei 20 % sind es ¥7.200 pro Kopf.',
          'Zahlen 2 Ältere je 1,5 Anteile, wie es in Korea oft vorkommt, zahlen sie ¥8.000 und die übrigen 6 je ¥5.400. Zahlt jeder, was er bestellt hat, wie in Deutschland üblich, hängt es von der Bestellung ab. Dasselbe Essen kann je nach Zahlweise um mehr als ¥1.000 pro Person abweichen.'
        ] },
        { h: 'Mit Freunden aus dem Ausland: gleich im ersten Satz klären', p: [
          'Mit Leuten aus einer anderen Bezahlkultur macht es eine Absprache beim Hinsetzen einfacher. „Shall we split it evenly?“ oder „Separate checks?“ sind einfache Fragen.',
          'In Ländern mit Trinkgeld erspart ein frühes „wir teilen inklusive Trinkgeld“ das Nachrechnen am Ende.'
        ] },
      ],
      tips: [
        { h: 'In China helfen Apps beim Teilen', p: 'Chinesische Zahlungs-Apps haben Teilen-Funktionen. Erklärungen zufolge hat Alipay eine „AA“-Funktion und WeChat eine Teilen-Funktion in Gruppenchats. Die Apps senken die psychologische Hürde des Teilens.' },
        { h: 'Selbst innerhalb eines Landes unterscheiden sich die Generationen', p: 'In Korea teilen die Jungen häufiger, ebenso in chinesischen Städten. Gehen Sie nicht davon aus, dass man „in diesem Land so macht“; die Frage „getrennt oder zusammen?“ ist am sichersten.' },
      ],
      faq: [
        { q: 'Ist es im Ausland unhöflich, die Rechnung zu teilen?', a: 'Das hängt von Land und Anlass ab. In China kann man das Teilen mit jemandem vermeiden, dem man nicht nahesteht. Im Zweifel fragen Sie zuerst nach dem dortigen Brauch.' },
        { q: 'Wie geht man beim Teilen mit dem Trinkgeld um?', a: 'Sie können es gleichmäßig oder nach dem Verzehr verteilen. Wenn Sie es vorher festlegen, läuft das Bezahlen glatter.' },
        { q: 'Wie teilt man in Korea die Rechnung?', a: 'Die Sitte, dass die ältere oder einladende Person zahlt, ist noch stark; unter Jüngeren soll das Teilen aber zunehmen. Es kommt auf die Beziehung an – nachfragen ist am sichersten.' },
      ],
      sources: ['Korea JoongAng Daily: „I’ll get it. My treat!“', 'Korea Times: Gen Z teilt die genauen Kosten', 'eChineseLearning: Wann man „AA“ zahlt (die Rechnung teilt)', 'Berlin.de: Trinkgeld', 'JAL Card: Trinkgeld in den USA (auf Japanisch)'],
    },
    {
      slug: 'going-dutch',
      title: 'Warum heißt Rechnungsteilen „going Dutch“? Der Mythos und was man weiß',
      description: 'Der Ursprung von „going Dutch“. Gibt es Belege für die beliebte Geschichte von der Beleidigung aus den englisch-niederländischen Kriegen? Was Wörterbücher und Etymologie-Quellen sagen, einfach erklärt.',
      lead: 'Der englische Ausdruck für das Teilen der Rechnung ist „going Dutch“. Warum die Niederländer?',
      sections: [
        { h: 'Bedeutung: Jeder zahlt seinen Anteil', p: [
          '„Dutch treat“ und „going Dutch“ bedeuten, dass jede Person ihren eigenen Teil zahlt, statt dass eine Person für alle zahlt. Es entspricht dem japanischen „warikan“.',
        ] },
        { h: 'Die verbreitete Geschichte: die englisch-niederländischen Kriege', p: [
          'Eine weit erzählte Geschichte besagt, dass die Engländer in den Kriegen des 17. Jahrhunderts zwischen England und den Niederlanden die Niederländer als geizig verspotteten und so der Ausdruck entstand. Auch Atlas Obscura, ein Webmagazin, nennt die Möglichkeit, dass diese Rivalität der Ursprung ist.',
        ] },
        { h: 'Die Sicht der Wörterbücher: kein Beleg gefunden', p: [
          'Dictionary.com sagt, es habe keinen Beleg für diese Geschichte gefunden. „Dutch treat“ ist erstmals 1873 in einer Zeitung in Missouri belegt, und die stärkste Ansicht ist, dass es ein amerikanischer Ausdruck des 19. Jahrhunderts ist. Die Verbform „go Dutch“ ist 1914 belegt.',
          'Dictionary.com erklärt, „Dutch“ könnte hier nicht die Menschen aus den Niederlanden meinen, sondern die „Pennsylvania Dutch“ (Einwanderer deutscher und schweizerischer Herkunft). Eine andere Quelle erklärt, „Dutch“ sei im Sinne von „deutsch“ gebraucht worden. Selbst darüber, worauf sich „Dutch“ bezieht, gehen die Meinungen also auseinander.',
        ] },
        { h: 'Ein Hinweis zum Gebrauch', p: [
          'Im Gespräch mit Ausländern können Sie „Let’s split the bill.“ sagen und müssen sich um den Ursprung des Ausdrucks keine Gedanken machen.',
        ] },
        { h: 'Beispielnachrichten zum Einsammeln auf Englisch', p: [
          '„It comes to 3,800 yen each. Please pay me by Friday. Cash or PayPay is fine.“ (Pro Person so viel; bitte bis Freitag zahlen, bar oder per PayPay.)',
          'Haben die Organisatoren einen Rabatt, nennen Sie den Grund, damit niemand es falsch versteht: „The organizers pay a little less, so it is 4,300 yen for everyone else.“'
        ] },
        { h: 'Wie sagt man gestaffelte Aufteilung auf Englisch?', p: [
          'Für eine Aufteilung mit unterschiedlichen Beträgen gibt es kein einzelnes Wort. „Split it unevenly“ oder „split it by ratio“ bringen es rüber.',
          'Wer sagt, wie viele Anteile jemand zahlt, etwa „The boss pays 1.5 shares.“, ist konkret und gut zu verstehen.'
        ] },
      ],
      tips: [
        { h: 'Es gibt andere englische Wendungen dafür', p: '„Split the bill“ und „Let’s split it“ bedeuten einfach, die Rechnung zu teilen, und werden von allen verstanden. Sie enthalten kein „Dutch“, Sie müssen sich also nicht um die Etymologie sorgen.' },
        { h: 'Vorsicht bei unterhaltsamen Etymologien', p: 'Unterhaltsame Geschichten über Wortherkünfte verbreiten sich leicht und werden oft ohne Beleg zur gängigen Meinung. Wie hier schreiben Wörterbuchredaktionen manchmal „kein Beleg“. Genauer ist es zu sagen: „Es gibt angeblich eine Theorie, wonach …“.' },
      ],
      faq: [
        { q: 'Ist „Going Dutch“ eine Beleidigung?', a: 'Eine der Ursprungstheorien besagt, es habe die Niederländer verspottet; manche Menschen achten deshalb darauf. Der wahre Ursprung ist unbekannt, daher ist „split the bill“ eine sichere Alternative.' },
        { q: 'Seit wann wird es verwendet?', a: 'Der älteste Beleg für „Dutch treat“ soll aus einer amerikanischen Zeitung von 1873 stammen, „go Dutch“ ist 1914 belegt.' },
        { q: 'Was ist der gängigste englische Ausdruck fürs Rechnungteilen?', a: '„Split the bill“ ist am verbreitetsten. „Go Dutch“ versteht man auch, manche finden es aber etwas altmodisch.' },
      ],
      sources: ['Dictionary.com: going Dutch', 'Atlas Obscura: The Warlike Origins of „Going Dutch“', 'World Wide Words: Going Dutch'],
    },
    {
      slug: 'warikan-rekishi',
      title: 'Geschichte und Ursprung von „warikan“: von „kakushutsu“ zu „warikan“',
      description: 'Wie alt ist das Wort „warikan“? Wir verfolgen es anhand der Jahre des ersten Auftretens in Wörterbüchern: „kakushutsu“ in der späten Muromachi-Zeit, „warimae“ in der Edo-Zeit und „warikan“ in der frühen Showa-Zeit.',
      lead: 'Das Wort „warikan“, das Sie ohne nachzudenken benutzen, ist die jüngste Form von Wörtern, die bis in die Muromachi-Zeit (vor 1573) zurückreichen.',
      sections: [
        { h: 'Späte Muromachi-Zeit: „kakushutsu“', p: [
          'In der späten Muromachi-Zeit (16. Jahrhundert) nannte man es „kakushutsu“, wenn jede Person ein wenig Geld oder Güter beisteuerte. Es bedeutete nicht, gleichmäßig zu teilen; jede Person gab, was sie konnte.',
        ] },
        { h: '1737: „warimae“', p: [
          'Laut dem Nihon Kokugo Daijiten stammt der älteste Beleg für „warimae“, das einen gleichen Anteil bedeutet, von 1737, aus der Mitte der Edo-Zeit. „Warimae“ ist der Anteil, der jeder Person zugewiesen wird, wenn Geld eingesammelt oder verteilt wird.',
        ] },
        { h: '1867: „warimae kanjo“; 1925: „warikan“', p: [
          'Der älteste Beleg für „warimae kanjo“ soll von 1867 sein (die letzten Jahre der Edo-Zeit). Die Kurzform „warikan“ soll von 1925 sein (das Ende der Taisho-Zeit). Die Schreibweise „割り勘“ soll sich in der frühen Showa-Zeit verbreitet haben.',
        ] },
        { h: 'Das heutige „warikan“ reicht etwa 100 Jahre zurück', p: [
          'Das Wort „warikan“ lässt sich bis zu etwa 100 Jahre alten Aufzeichnungen zurückverfolgen. Das Jahr des ersten Auftretens im Wörterbuch ist jedoch „der älteste bestätigte Beleg“, nicht unbedingt das Jahr, in dem das Wort in Gebrauch kam. Es kann früher benutzt worden sein.',
        ] },
        { h: 'Nachgezählt: Wie lange das Wort zum Kürzerwerden brauchte', p: [
          'Stellt man die ersten Wörterbuchbelege nebeneinander, liegen zwischen „warimae“ (1737) und „warimae kanjo“ (1867) 130 Jahre und von dort bis „warikan“ (1925) 58 Jahre. 2026 ist „warikan“ seit 101 Jahren belegt.',
          'Man sieht, wie ein langes Wort durch den Gebrauch kürzer wird. Heute schreibt man es oft auch in Katakana.'
        ] },
        { h: 'Andere Wörter für warikan und wann man sie benutzt', p: [
          'Für gleiche Teile „kinto-wari“ oder „atama-wari“; nur für das, was man hatte, „jippi seisan“ oder „kakuji barai“; für Beträge je nach Rolle „keisha warikan“. Das passende Wort verhindert Missverständnisse.',
          'In einer Zahlungsnachricht wird ein bloßes „warikan“ meist als „gleich“ verstanden. Wenn die Beträge unterschiedlich sind, gleich zu Beginn „gestaffelte Aufteilung“ schreiben.'
        ] },
      ],
      tips: [
        { h: 'Die Theorie, es komme von „die Rechnung teilen“, ließ sich nicht bestätigen', p: 'Man liest oft die Erklärung, „warikan komme von ‚die Rechnung teilen‘“, doch im von uns geprüften Umfang fanden wir keine Aussage, die sie direkt stützt. Wörterbücher sagen, es sei eine Abkürzung von „warimae kanjo“.' },
        { h: 'Seit der Edo-Zeit gab es mehrere Wörter für die Idee', p: 'Dieselbe Bedeutung wurde als „kakushutsu“, „warimae“ und „warimae kanjo“ ausgedrückt, mit leichten Veränderungen je nach Zeit. Die heutige gestaffelte Aufteilung lässt sich als neue Form ansehen, die der Idee der gleichmäßigen Aufteilung Unterschiede der Position hinzufügt.' },
      ],
      faq: [
        { q: 'Ist das Teilen der Rechnung ein rein japanischer Brauch?', a: 'Nein. Das Englische hat „going Dutch“ und „split the bill“. Wer zahlt, unterscheidet sich aber von Land zu Land.' },
        { q: 'Was bedeutet das „kan“ in „warikan“?', a: 'Wörterbücher sagen, es sei die Kurzform von „warimae kanjo“, und das „kan“ gilt als das von „kanjo“ (Rechnung).' },
        { q: 'Welche anderen Wörter bedeuten warikan?', a: '„Kinto-wari“, „atama-wari“, „kakuji barai“, „jippi seisan“ und „keisha warikan“ sind üblich. Das zur Methode passende Wort vermeidet Verwirrung beim Einsammeln.' },
      ],
      sources: ['MoneyForward: Ursprung von „warikan“ (nennt die Jahre des ersten Auftretens aus dem Nihon Kokugo Daijiten; auf Japanisch)'],
    },
    {
      slug: 'nomanai-hito',
      title: 'Wie Nichttrinker zahlen sollten: gleich viel, weniger oder getrennte Rechnung',
      description: 'Drei Wege, wie Nichttrinker bei einer Feier mit Alkohol zahlen können, mit Vor- und Nachteilen. In einer Umfrage waren über 30 % mit der Bezahlung bei Firmenfeiern unzufrieden.',
      lead: 'Ist es fair, wenn Trinkende und Nichttrinkende gleich viel zahlen? Ein Thema, mit dem sich Organisatoren oft schwertun.',
      sections: [
        { h: 'Drei Wege', p: [
          '(1) Alle zahlen gleich viel. Am einfachsten, aber Nichttrinker sind oft unzufrieden. (2) Nichttrinker zahlen etwas weniger. Ein Rabatt von ¥500–1.000 ist üblich. (3) Getränke auf einer getrennten Rechnung. Fair, weil jede Person zahlt, was sie getrunken hat, aber aufwendiger.',
        ] },
        { h: 'Beispiel für (2)', p: [
          'Beispiel: Ein Trinkpauschal-Menü für ¥5.000 bei 12 Personen (9 trinken, 3 nicht). Die 3 Nichttrinker bekommen ¥1.000 Rabatt. Sie zahlen zusammen ¥3.000 weniger, und die 9 Trinkenden teilen sich diese Differenz. ¥3.000 ÷ 9 ≈ ¥333, die Trinkenden zahlen also ¥5.333, aufgerundet ¥5.400. Nichttrinker zahlen ¥4.000.',
          'Die Summe ist ¥5.400 × 9 + ¥4.000 × 3 = ¥60.600, also ¥600 mehr als die Kosten von ¥60.000.',
        ] },
        { h: 'Vorher festlegen und in die Einladung schreiben', p: [
          'Sagt jemand nach der Feier „Trinkende sollten mehr zahlen“, gibt es Streit. Steht in der Einladung ein Satz — „Nichttrinker erhalten ¥1.000 Rabatt“ —, können die Teilnehmenden selbst wählen.',
        ] },
        { h: 'Niemanden zum Trinken drängen', p: [
          'Es gibt viele Gründe, nicht zu trinken: Konstitution, Autofahren, Gesundheit. Auch ohne nach dem Grund zu fragen, hilft eine „günstigere“ Option, damit Nichttrinker entspannt teilnehmen können.',
        ] },
        { h: 'Unsere Rechnung: Wer nicht trinkt, zahlt 30 % weniger oder die Hälfte', p: [
          'Für ein Essen für ¥50.000 mit 10 Personen, gerundet auf ¥100: Mit 1 Nichttrinker bei 30 % Rabatt zahlen die Trinkenden ¥5.200 und er ¥3.600. Bei 2 sind es ¥5.400 und ¥3.700, bei 3 ¥5.600 und ¥3.900.',
          'Zum halben Preis ergeben 2 Nichttrinker ¥5.600 für die Trinkenden und ¥2.800 für sie, 3 ergeben ¥5.900 und ¥2.900. Ab 3 Nichttrinkern hält ein Rabatt von 30 % statt der Hälfte den Aufschlag der Trinkenden bei rund ¥600 pro Kopf.'
        ] },
        { h: 'Eine Zeile für die Nachricht', p: [
          '„Wer nicht trinkt, zahlt ¥3.600 (der Getränke-Flatrate-Anteil ist abgezogen).“ Betrag und Grund zusammen zu nennen erspart es jedem, das Thema selbst anzusprechen.',
          'Jeder hat eigene Gründe, nicht zu trinken. Einfach „wer nicht trinkt“ zu schreiben lässt die Wahl ohne Erklärung.'
        ] },
      ],
      tips: [
        { h: 'Über 30 % waren mit der Bezahlung bei Trinkrunden unzufrieden', p: 'In einer Umfrage von pring aus dem Jahr 2018 waren über 30 % der Menschen mit der Bezahlung bei Firmenfeiern unzufrieden, und es wurden Probleme wie Leute gemeldet, die ohne zu zahlen gingen.' },
        { h: 'Unmut über „gleich viel für Nichttrinker“ ist weiterhin zu hören', p: 'Ein Artikel von Mynavi News aus dem Jahr 2026 stellte ebenfalls den Unmut darüber vor, dass Nichttrinker gleich viel zahlen wie Trinkende, sowie Stimmen, die das nicht als „Verlängerung der Arbeit“ akzeptieren können (im Artikel ließ sich kein Prozentsatz bestätigen). Auch bei chinesischen Banketten wird angemerkt, dass gleichmäßiges Teilen wegen des hohen Alkohol- und Zigarettenkonsums unfair sei. Es ist eine Sorge, die Grenzen überschreitet.' },
      ],
      faq: [
        { q: 'Wie behandle ich Personen, die nur alkoholfreie Getränke trinken?', a: 'Bei einem Trinkpauschal-Menü gibt es Beispiele, wo Personen, die nur alkoholfrei trinken, etwas weniger zahlen. Der Organisator legt die Differenz fest und schreibt sie in die Einladung.' },
        { q: 'Was, wenn der Organisator am meisten trinkt?', a: 'Betrachten Sie den Rabatt des Organisators getrennt von den Unterschieden im Trinkverhalten. Beides in die Einladung zu schreiben, erleichtert die Akzeptanz.' },
        { q: 'Zahlen Nichttrinker bei einer Getränke-Flatrate gleich viel?', a: 'Viele Lokale berechnen die Flatrate für alle, deshalb ist es oft gleich. Wenn Sie das stört, können die anderen je ein wenig vom Anteil der Nichttrinker übernehmen.' },
      ],
      sources: ['Mynavi News (7. November 2026; auf Japanisch)', 'pring: Umfrage zur Bezahlung bei Firmenfeiern (2018; auf Japanisch)', 'eChineseLearning: Wann man „AA“ zahlt (die Rechnung teilt)'],
    },
    {
      slug: 'jun-arukoru',
      title: 'Getränke in „reinem Alkohol“ zählen: 500 ml Bier sind etwa 20 g – und eine Dose Chuhai?',
      description: 'Ein Getränk ist nicht immer ein Getränk. Das japanische Ministerium für Gesundheit, Arbeit und Soziales zählt Alkohol in Gramm reinen Alkohols. Sehen Sie die Formel und Beispiele für Bier, Chuhai und Sake.',
      lead: 'Die Regierung zählt Getränke nicht in Gläsern, sondern in Gramm reinen Alkohols. Hier die wenig bekannte Rechnung.',
      sections: [
        { h: 'Was ist „reiner Alkohol“?', p: [
          'Der Leitfaden des Ministeriums für Gesundheit, Arbeit und Soziales zum gesundheitsbewussten Trinken sagt, es sei wichtig, auf die Menge an reinem Alkohol in einem Getränk zu achten und das eigene Limit festzulegen.',
          'Die Formel lautet: Volumen (ml) × Alkoholgehalt (%) ÷ 100 × 0,8. Die 0,8 ist die Dichte von Alkohol.',
        ] },
        { h: 'Rechnen wir', p: [
          '500 ml Bier mit 5 % sind 500 × 5 ÷ 100 × 0,8 = 20 g. Der Leitfaden nennt denselben Wert als Beispiel.',
          'Mit derselben Formel ergibt eine 350-ml-Dose Chuhai mit 7 % etwa 19,6 g, eine 500-ml-Dose mit 7 % 28 g und ein Go (180 ml) Sake mit 15 % etwa 21,6 g. Das sind mit der Formel berechnete Werte; der Gehalt unterscheidet sich je nach Produkt, prüfen Sie also das Etikett.',
        ] },
        { h: 'Der Leitfaden des Ministeriums', p: [
          'Der Leitfaden sagt, dass eine durchschnittliche Tagesmenge von 40 g oder mehr reinem Alkohol bei Männern bzw. 20 g oder mehr bei Frauen das Risiko lebensstilbedingter Erkrankungen erhöht.',
          'Das ist keine „bis hierher ist es unbedenklich“-Linie und sagt nichts über die persönliche Verträglichkeit aus. Die Wirkung hängt von Alter, Geschlecht und Konstitution ab.',
        ] },
        { h: 'Was Organisatoren beachten sollten', p: [
          'Der japanische nationale Grundplan verlangt, Menschen, die sonst nicht trinken, nicht zum Trinken zu drängen.',
          'Alkohol-Belästigung kann auch ohne Absicht entstehen, und erzwungenes Trinken hat zu akuten Alkoholvergiftungen und sogar zu Todesfällen geführt. Zuerst nach alkoholfreien Getränken zu fragen, beruhigt Nichttrinker, und das gehört zur Aufgabe eines Organisators.',
        ] },
        { h: 'Schnelltabelle: Wie viel Gramm hat ein Glas?', p: [
          'Mit angenommenen Mengen und Stärken und der Formel „ml × Alkoholgehalt × 0,8“: ein mittleres Bier vom Fass (350 ml, 5 %) hat 14,0 g, ein Highball oder Zitronen-Sour (350 ml, 7 %) 19,6 g, ein Go Sake (180 ml, 15 %) 21,6 g und ein Glas Wein (120 ml, 12 %) 11,5 g.',
          'Mengen und Stärken sind je nach Lokal verschieden, also nur Richtwerte. Trotzdem liegen Bier und Sour schon um das 1,4-Fache auseinander.'
        ] },
        { h: 'Mit welchem Glas erreicht man 20 g?', p: [
          'Mit 20 g als Linie sind es etwa 1,4 mittlere Biere, ungefähr 1 Highball oder Sour, und beim Sake ist sie mit einem einzigen Go überschritten.',
          'Drei oder vier Getränke bei einer 2-Stunden-Flatrate ergeben rund 40 g, egal was man trinkt. Es hilft, wenn der Organisator alkoholfreie Getränke leicht bestellbar macht.'
        ] },
      ],
      tips: [
        { h: '„Ein Getränk“ kann das 1,4-Fache enthalten', p: 'Bei gleichen 500 ml sind Bier mit 5 % 20 g und Chuhai mit 7 % 28 g. Da 28 ÷ 20 = 1,4, ist es das 1,4-Fache an Alkohol. Bei einer Feier mit Trinkpauschale hilft es, auf den Gehalt statt auf die Zahl der Gläser zu achten, um nicht zu übertreiben.' },
        { h: 'Die „0,8“ hat mit Gewicht zu tun', p: 'Die 0,8 in der Formel ist die Dichte von Alkohol (sein Gewicht im Vergleich zum gleichen Volumen Wasser). Gramm messen das Gewicht des Alkohols, eine andere Zählung als die Milliliter, die Sie trinken.' },
      ],
      faq: [
        { q: 'Wie berechnet man reinen Alkohol?', a: 'Volumen (ml) × Gehalt (%) ÷ 100 × 0,8. Zum Beispiel sind 500 ml Bier mit 5 % 20 g.' },
        { q: 'Sind 40 g für Männer und 20 g für Frauen unbedenkliche Mengen?', a: 'Nein. Es sind die durchschnittlichen Tagesmengen, ab denen das Risiko lebensstilbedingter Erkrankungen steigen soll. Sie sind weder eine unbedenkliche Menge noch eine persönliche Verträglichkeit.' },
        { q: 'Was tun, wenn jemand auf der Feier nicht trinkt?', a: 'Drängen Sie nicht zum Trinken und sorgen Sie für alkoholfreie Getränke. Die Wirkung hängt von der Konstitution ab, zwingen Sie also niemanden.' },
        { q: 'Wie viel reinen Alkohol hat ein Highball?', a: 'Bei 350 ml und 7 % etwa 19,6 g. Es hängt von Glasgröße und Stärke ab, also als Richtwert verstehen.' },
      ],
      sources: ['Ministerium für Gesundheit, Arbeit und Soziales: Leitfaden zum gesundheitsbewussten Trinken (auf Japanisch)'],
    },
    {
      slug: 'kousei-haibun',
      title: 'So verteilen Sie, was nicht glatt aufgeht: das D’Hondt-Verfahren der Wahlen für Preise nutzen',
      description: 'Preise oder Geld im Verhältnis zur Gruppengröße zu verteilen, geht selten glatt auf. Wir haben das D’Hondt-Verfahren und das Verfahren des größten Rests ausprobiert, die bei Wahlen zur Sitzverteilung dienen.',
      lead: 'Sie möchten 10 Bingo-Preise an drei unterschiedlich große Abteilungen verteilen. Die Art, wie Wahlsitze verteilt werden, kann helfen.',
      sections: [
        { h: 'Auch Wahlen kennen das Problem „geht nicht glatt auf“', p: [
          'Bei der Verhältniswahl werden Sitze nach Stimmen vergeben, doch die Zahlen gehen fast nie glatt auf. Deshalb nutzt man ein festes Rechenverfahren.',
          'Das Repräsentantenhaus und das Haus der Councillors in Japan verwenden für die Verhältnissitze das D’Hondt-Verfahren.',
        ] },
        { h: 'So funktioniert D’Hondt', p: [
          'Teilen Sie die Zahl jeder Gruppe durch 1, 2, 3 und so weiter, und vergeben Sie die Sitze an die größten Ergebnisse (Quotienten), bis alle vergeben sind.',
          'In einem Wahlbeispiel ergibt die Verteilung von 6 Sitzen auf vier Parteien mit 10.000, 4.500, 3.000 und 1.000 Stimmen 4, 1, 1 und 0 Sitze.',
        ] },
        { h: '10 Preise verteilen', p: [
          'Angenommen, Abteilung A hat 12 Personen, B 7 und C 3 (insgesamt 22), und es gibt 10 Preise. Mit D’Hondt erhält A 6, B erhält 3 und C erhält 1.',
          'Beim Verfahren des größten Rests teilt man durch die Zahl der Personen pro Preis (22 ÷ 10 = 2,2), vergibt die ganzen Zahlen und gibt den Rest an die größten Reste. In diesem Beispiel ergibt es ebenfalls 6 für A, 3 für B und 1 für C.',
        ] },
        { h: 'Das Verfahren kann das Ergebnis ändern', p: [
          'Das Verfahren des größten Rests ist für einen seltsamen Effekt bekannt: Eine Erhöhung der Gesamtzahl kann den Anteil einer Gruppe verringern (das „Alabama-Paradoxon“).',
          'Legen Sie das Verfahren vor der Verteilung fest und geben Sie es bekannt, dann gibt es hinterher keinen Streit.',
        ] },
        { h: 'Unsere Rechnung: 5 Preise für Teams aus 6, 3 und 1', p: [
          'Nach dem D’Hondt-Verfahren bekommt das 6er-Team 4, das 3er-Team 1 und das 1er-Team 0. Nach dem Verfahren der größten Reste sind es 3, 2 und 0. Bei gleicher Teamgröße ändert sich der Anteil des mittleren Teams je nach Verfahren.',
          'D’Hondt bevorzugt große Teams leicht. Wer das Verfahren vorher festlegt, hat danach weniger Beschwerden.'
        ] },
        { h: 'Unsere Rechnung: ¥900 Überschuss auf 3 Abteilungen verteilen', p: [
          'Für Abteilungen mit 12, 7 und 3 Personen haben wir neun ¥100-Münzen nach Kopfzahl verteilt. Sowohl D’Hondt als auch größte Reste ergeben ¥500, ¥300 und ¥100.',
          'So nach Anteil zu verteilen überzeugt kleine Abteilungen mehr als ein vages „der Rest geht an die zweite Runde des großen Teams“.'
        ] },
      ],
      tips: [
        { h: 'D’Hondt ist nach einem belgischen Gelehrten benannt', p: 'Das Verfahren ist nach dem belgischen Juristen Victor D’Hondt benannt. Er soll es 1899 vorgeschlagen haben, und im Jahr darauf wurde es bei der Wahl zur belgischen Abgeordnetenkammer verwendet.' },
        { h: 'Es lässt sich auch für übriges Geld nutzen', p: 'Wenn sich einige Organisatoren den Überschuss vom Aufrunden auf ¥100 teilen, funktioniert derselbe Gedanke. Behandeln Sie den Lastanteil jeder Person wie „Stimmen“, und Sie haben eine begründete Art der Aufteilung.' },
      ],
      faq: [
        { q: 'Was ist das D’Hondt-Verfahren?', a: 'Die Zahl jeder Gruppe wird durch 1, 2, 3 … geteilt, und es wird an die größten Ergebnisse vergeben. Es wird bei Verhältniswahlen in Japan verwendet.' },
        { q: 'Wie unterscheidet es sich vom Verfahren des größten Rests?', a: 'Das Verfahren des größten Rests teilt durch eine Standardquote, vergibt die ganzen Zahlen und gibt den Rest an die größten Reste. Die Ergebnisse können übereinstimmen oder nicht.' },
        { q: 'Was tun, wenn die Rechnung nicht glatt aufgeht?', a: 'Meist rundet man auf ¥100 oder ähnlich und legt fest, wofür der Rest ist. Soll er auf mehrere Gruppen verteilt werden, eignen sich D’Hondt und ähnliche Verfahren.' },
      ],
      sources: ['Wahlkommission der Präfektur Shimane: Sitzverteilung nach dem D’Hondt-Verfahren (auf Japanisch)', 'Seijiyama: Das D’Hondt-Verfahren für Verhältnissitze (auf Japanisch)', 'All About: Wie Verhältnissitze verteilt werden (auf Japanisch)'],
    },
    {
      slug: 'kaihi-takasugi',
      title: 'So prüfen Sie, ob Ihr Beitrag zu hoch ist: Vielfache des Basispreises, Umfragewerte und was in die Einladung gehört',
      description: 'Eine Möglichkeit zu prüfen, ob ein Beitrag zu hoch ist, indem man fragt: „Das Wievielfache des Basispreises ist es?“, mit Beispielen. Dazu eine Umfrage zu Firmenfeiern und was in Ihre Einladung gehört.',
      lead: 'Wenn der Organisator einen Überschuss oder einen Rabatt einrechnet, steigt der Betrag der anderen etwas. Hier eine Möglichkeit, mit Zahlen zu prüfen, ob es zu weit gegangen ist.',
      sections: [
        { h: 'Beurteilen Sie „zu hoch“ am Verhältnis zum Basispreis', p: [
          'Hier heißt „Basispreis“ die Gesamtkosten geteilt durch die Gesamtzahl der Personen. Wer sich ansieht, das Wievielfache des Basispreises jeder Gast zahlt, erkennt die Höhe des Aufschlags auf einen Blick.',
          'Kanji Warikan zeigt einen Hinweis, wenn dieses Vielfache 1,2 oder mehr erreicht. Das ist ein von uns gesetzter Richtwert, kein rechtlicher oder durch eine Umfrage begründeter Standard.',
        ] },
        { h: 'Beispiel: ¥30.000, 10 Personen, mit wechselndem Überschuss', p: [
          'Bei ¥30.000 und 10 Personen (1 Organisator) ist der Basispreis ¥30.000 ÷ 10 = ¥3.000. Zahlt der Organisator nichts und der Überschuss ist ¥0, ¥3.000 oder ¥6.000, zahlt jeder Gast ¥3.400, ¥3.700 oder ¥4.000 (auf ¥100 aufgerundet).',
          'Die Vielfachen sind 3.400 ÷ 3.000 ≈ 1,13, 3.700 ÷ 3.000 ≈ 1,23 und 4.000 ÷ 3.000 ≈ 1,33. Selbst bei null Überschuss hebt es den Betrag der anderen auf etwa das 1,13-Fache, wenn der Organisator nichts zahlt.',
        ] },
        { h: 'Auch Umfragewerte helfen', p: [
          'In einer Umfrage von pring aus dem Jahr 2018 lag der durchschnittlich „wünschenswerte“ Beitrag für eine Firmenfeier bei ¥2.636 für normale Beschäftigte und bei ¥16.186 für Abteilungsleitungen und höher. Die Umfrage wies außerdem auf eine große Lücke zu dem hin, was tatsächlich gezahlt wurde.',
          'Es wurde auch berichtet, dass über 30 % mit der Bezahlung bei Firmenfeiern unzufrieden waren. Die Umfrage ist jedoch etwa acht Jahre alt und hängt von der Art der Feier ab. Sie zeigt nicht den heutigen üblichen Preis, nehmen Sie sie also als einen Anhaltspunkt unter mehreren.',
        ] },
        { h: 'Schreiben Sie die Aufschlüsselung in die Einladung', p: [
          'Hört man nur den Betrag, wirkt er teuer. Ein Satz zum Rabatt des Organisators oder dazu, wofür ein Überschuss verwendet wird, macht es wahrscheinlicher, dass er akzeptiert wird.',
          'Die „Mitteilung an die Teilnehmenden“ in Kanji Warikan (japanische Version) schreibt den Rabatt des Organisators, die Rundungseinheit und den Mehrbetrag gegenüber den Kosten automatisch hinein.',
        ] },
        { h: 'Unsere Rechnung: der höchste Gewinn, der unter 1,2× bleibt', p: [
          'Mit 1 Organisator und ohne Rabatt haben wir den größten Gewinn gesucht, bei dem die anderen höchstens das 1,2-Fache des Grundbetrags zahlen: ¥6.000 bei ¥30.000 und 10 Personen, ¥4.000 bei ¥20.000 und 5, ¥10.000 bei ¥50.000 und 10 sowie ¥20.000 bei ¥100.000 und 20.',
          'Jedes Mal waren es genau 20 % der Kosten. „Gewinn des Organisators bis 20 % der Kosten“ ist eine praktische Faustregel für den Beitrag.'
        ] },
        { h: 'So formuliert, dass keiner sagt „du hast zu viel genommen“', p: [
          'Die Aufschlüsselung in Klammern dazuschreiben: „Beitrag ¥3.300 (Lokal ¥30.000 + ¥3.000 für die Mühe des Organisators, geteilt durch 10)“.',
          'Das gleich zu sagen ist für alle viel angenehmer als ein später entdeckter Überschuss.'
        ] },
      ],
      tips: [
        { h: 'Derselbe Überschuss wiegt bei weniger Personen schwerer', p: 'Ein Überschuss von ¥3.000 auf 9 Gäste verteilt sind etwa ¥333 pro Person, auf 4 sind es ¥750. Bei kleinen Feiern ergibt derselbe Überschuss ein größeres Vielfaches; schauen Sie also zuerst auf das Vielfache.' },
        { h: 'Das Vielfache ist ein „Achtung“-Signal, kein Verbot', p: 'Über dem 1,2-Fachen heißt nicht, dass man es nicht tun darf. Haben Sie den Grund vorher erklärt und sind alle einverstanden, ist es in Ordnung. Wichtig ist, vor dem Einsammeln zu erklären.' },
      ],
      faq: [
        { q: 'Bis zu welchem Vielfachen ist es vertretbar?', a: 'Einen festen Standard gibt es nicht. Kanji Warikan zeigt ab 1,2 einen Hinweis, aber das ist nur ein Richtwert. Wichtig ist, den Grund vorher zu erklären.' },
        { q: 'Was ist der Basispreis?', a: 'Die Gesamtkosten geteilt durch die Gesamtzahl der Personen. Kanji Warikan rundet ihn auf eine Einheit wie ¥100 auf und berechnet damit das Vielfache.' },
        { q: 'Wie viel Überschuss ist normal?', a: 'Es gibt keinen festen Wert. Rechnen Sie zuerst mit ¥0 Überschuss und prüfen Sie dann, das Wievielfache des Basispreises der Aufschlag ergibt.' },
        { q: 'Wie viel darf der Organisator für seine Mühe nehmen?', a: 'Es gibt keine Regel. Nach den Berechnungen dieser Seite liegt die Obergrenze bei 20 % der Kosten, wenn die anderen höchstens das 1,2-Fache des Grundbetrags zahlen sollen.' },
      ],
      sources: ['Umfragebericht zu Firmenfeiern (pring, 2018, über @Press; auf Japanisch)'],
    },
  ],
};

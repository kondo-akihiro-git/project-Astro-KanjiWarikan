import type { LangPack } from '../types';
import { demoNums } from './util';

const n = demoNums('pl');

/** Polski. Treść ogranicza się do tego, co mówią przywołane źródła; przykłady liczone są w jenach (¥) i zaokrąglane w górę do ¥100. */
export const PACK: LangPack = {
  ui: {
    brand: 'Kanji Warikan', crumbHome: 'Kanji Warikan', crumbCol: 'Artykuły', crumbLabel: 'Ścieżka nawigacji',
    tips: 'Warto wiedzieć', faq: 'Najczęstsze pytania', src: 'Źródła', more: 'Powiązane artykuły', use: 'Otwórz kalkulator', all: 'Wszystkie artykuły', read: 'Czytaj artykuł',
    checked: (d) => `Sprawdzono ${d}. Liczby i zasady mogą się zmieniać. W sprawach podatkowych lub prawnych zapytaj dodatkowo specjalistę lub oficjalne źródło. Wykresy przygotowano specjalnie na tę stronę.`,
    idxTitle: 'Poradniki dla organizatorów spotkań', idxDesc: 'Poradniki dla organizatorów: schodkowy podział rachunku, mnożniki dla przełożonych, jak płaci się w różnych krajach, pochodzenie «going Dutch» i więcej. Ze źródłami.',
    idxLead: 'Źródła podano na końcu każdego artykułu. To przykłady, a nie zasady: zdecydujcie razem w swojej grupie. Przykłady liczone są w jenach japońskich (¥), bo serwis powstał w Japonii.',
    faqTitle: 'Najczęstsze pytania: dzielenie rachunku i zbieranie pieniędzy', faqDesc: 'Odpowiedzi na częste pytania o dzielenie rachunku, zbieranie pieniędzy i zaokrąglanie oraz o to, jak korzystać z Kanji Warikan. Każdy artykuł ma źródła.',
    faqLead: 'Najczęstsze pytania organizatorów o dzielenie rachunku i zbieranie pieniędzy. Szczegóły są w poszczególnych artykułach.', faqTool: 'O tym narzędziu', faqBy: 'Pytania z poszczególnych artykułów',
    related: 'Powiązane', footer: 'Artykuły i najczęstsze pytania',
  },
  toolFaq: [
    { q: 'Czy Kanji Warikan jest darmowy?', a: 'Tak, jest darmowy.' },
    { q: 'Co potrafi policzyć?', a: 'Liczy schodkowy podział rachunku, w którym każdy płaci inną kwotę. Obsługuje zniżkę dla organizatora i zaokrąglanie w górę do wybranej jednostki.' },
    { q: 'Czy mogę użyć wyniku bez zmian?', a: 'To tylko jeden przykład podziału. Ustalcie w grupie zniżkę i to, co zrobić z nadwyżką pieniędzy.' },
  ],
  links: [['keisha-warikan', 'Jak podzielić rachunek schodkowo'], ['kanji-shukin-tips', 'Pięć wskazówek, jak zbierać pieniądze'], ['kaihi-takasugi', 'Jak sprawdzić, czy składka nie jest za wysoka'], ['sekai-warikan', 'Jak płaci się na świecie']],
  dict: {
    warnMore: 'Jak sprawdzić, czy składka nie jest za wysoka',
    nav: { guide: 'Jak używać', calc: 'Jak liczymy' },
    guidePage: {
      title: 'Jak używać | Kanji Warikan', description: 'Przewodnik krok po kroku po kalkulatorze dla organizatorów, wyjaśniony na prawdziwym ekranie.',
      h1: 'Jak używać', lead: 'Czerwona ramka pokazuje, czego dotyczy dany krok. Dotknij dowolnego obszaru albo naciśnij «Dalej», by przejść przez wszystkie.',
      pins: ['Wpisz łączne koszty. «Zaokrąglaj do» ustala jednostkę, do której zaokrąglane są kwoty.', 'Przyciskami + i − ustaw łączną liczbę osób (z organizatorami) i liczbę organizatorów.', 'Wybierz nadwyżkę, jakiej chcą organizatorzy: na każdego organizatora albo łącznie dla wszystkich organizatorów.', 'Wybierz zniżkę dla organizatora: 30%, połowa, za darmo albo dowolny procent. Dotknij ponownie, by ją usunąć.', 'Naciśnij «Oblicz», by zobaczyć wynik.', 'Zobaczysz, ile płacą goście i organizatorzy, zebraną sumę i nadwyżkę. Przy wysokich kwotach pojawia się niewielka uwaga.'],
      tryIt: 'Otwórz kalkulator', done: '✓ To wszystkie kroki', nav: ['Krok ', '◀ Wstecz', 'Dalej ▶'],
    },
    calcPage: {
      title: 'Jak liczymy | Kanji Warikan', description: 'Jak Kanji Warikan ustala udział każdej osoby: z wykresami i przykładem.',
      h1: 'Jak liczymy', lead: 'Szukamy najmniejszej kwoty na gościa, przy której nadal zbiera się potrzebna suma.',
      stepsH: 'Cztery kroki',
      steps: ['Ustal potrzebną sumę\nkoszty + oczekiwana nadwyżka', 'Zwiększaj kwotę gościa\nza każdym razem o jedną jednostkę zaokrąglenia', 'Wylicz kwotę organizatora\nkwota gościa × (1 − zniżka)\nzaokrąglona w dół', 'Weź pierwszą kwotę gościa,\nprzy której zbiera się dość'],
      legend: { cost: 'Koszty', profit: 'Nadwyżka', guest: 'Kwota gościa', org: 'Kwota organizatora' },
      exH: 'Przykład', exIntro: `Koszty ${n.E}, 10 osób (1 organizator), organizator nie płaci, nadwyżka ${n.P}`,
      barCaption: 'Zebrane = koszty + nadwyżka',
      exRows: [`Potrzeba: ${n.E} + ${n.P} = ${n.need}`, `9 gości × ${n.prev} = ${n.prevSum} → za mało`, `9 gości × ${n.g} = ${n.gSum} → wystarczy!`, `Organizator płaci ${n.f(0)}. Nadwyżka = ${n.gSum} − ${n.E} = ${n.profit}`],
      noteH: 'Warto wiedzieć', notes: ['Pieniędzy na pokrycie kosztów nigdy nie zabraknie.', 'Kwoty są zaokrąglane do wybranej jednostki, więc nadwyżka może wyjść trochę wyższa niż wpisana.'],
    },
  },
  fig: {
    keisha: ['Wykres słupkowy dla 10 osób: 2 organizatorów płaci po ¥1 700, pozostałych 8 po ¥3 400.', '¥30 000 na 10 osób, 2 organizatorów płaci połowę (zaokrąglone w górę do ¥100).', 'Kwota na osobę (¥30 000 / 10 osób)', 'Org.', '2 organizatorów = połowa / pozostałych 8 = po równo'],
    shukin: ['Podział ¥10 000 na 3 osoby: w dół ¥3 333 (brakuje ¥1); w górę ¥3 334 (¥2 za dużo).', '¥10 000 ÷ 3 = ¥3 333,33… Ustal wcześniej, co zrobić z resztą.', '¥10 000 ÷ 3 osoby: reszta', 'Zaokrąglenie w dół', '¥3 333 × 3', '= ¥9 999 (brakuje ¥1)', '→ organizator dokłada ¥1', 'Zaokrąglenie w górę', '¥3 334 × 3', '= ¥10 002 (¥2 za dużo)', '→ zatrzymać / na następny raz'],
    joshi: ['Ankieta o tym, jak płaci się za firmowe imprezy: po równo 37%, na koszt firmy 27%, płaci starszy 21%.', 'Jak płaci się za firmową imprezę (ankieta Basement Ups; artykuł nie podaje daty).', 'Jak płaci się za firmową imprezę?', 'Po równo', 'Na koszt firmy', 'Płaci starszy'],
    world: ['Jak cztery kraje radzą sobie z rachunkiem. Korea: zwykle płaci starszy rangą. Chiny: płaci gospodarz. Niemcy: napiwek jest dobrowolny, zaokrąglanie w górę jest zwyczajem. USA: napiwek się dolicza.', 'Zależy od kraju, pokolenia i okazji. To tylko tendencje.', 'Korea', 'Płacą starsi / gospodarze', 'Młodzi częściej dzielą', 'Chiny', 'Zwykle płaci gospodarz', 'Dzielenie: między bliskimi przyjaciółmi', 'Niemcy', 'Napiwek jest dobrowolny', 'Zaokrąglanie w górę jest zwyczajem', 'USA', 'Napiwek dolicza się do rachunku', 'Sprawdź, czy już jest wliczony'],
    dutch: ['Porównanie dwóch teorii. Nie znaleziono dowodu na teorię obelgi z wojen angielsko-holenderskich; za bardziej prawdopodobne uznaje się pochodzenie z amerykańskiego slangu XIX wieku.', '«Dutch treat» po raz pierwszy odnotowano w 1873 roku, a «go Dutch» w 1914.', 'Popularna historia', 'Obelga z', 'wojen angielsko-holenderskich', '→ nie znaleziono dowodu', 'Bardziej prawdopodobny pogląd', 'Amerykański slang XIX w.', 'Pierwszy raz w gazecie z 1873 r.', '→ znaczenie «Dutch» jest sporne'],
    history: ['Oś czasu: «kakushutsu» pod koniec okresu Muromachi, «warimae» w 1737, «warimae kanjo» w 1867, «warikan» w 1925.', 'Te lata to najstarsze potwierdzone przykłady w dużym słowniku japońskim, niekoniecznie początek użycia słowa.', 'XVI w.', 'kakushutsu', '1737', 'warimae', '1867', 'warimae kanjo', '1925', 'warikan', '«Warikan» to skrót od «warimae kanjo»'],
    nomanai: ['Trzy sposoby: wszyscy płacą po równo, niepijący płacą trochę mniej albo napoje liczy się osobno.', 'Nie ma jednej dobrej odpowiedzi. Zdecyduj wcześniej i napisz w zaproszeniu.', 'Po równo dla wszystkich', 'Prosto', 'ale mogą być narzekania', 'Taniej dla niepijących', 'Zniżka ¥500–1 000', 'Ogłosić wcześniej', 'Napoje osobno', 'Każdy płaci za to, co wypił', 'Więcej zachodu'],
    alcohol: ['Przykłady czystego alkoholu: 500 ml piwa 5% to 20 g, 350 ml chuhai 7% to 19,6 g, 500 ml chuhai 7% to 28 g, a jedno go (180 ml) sake 15% to 21,6 g.', 'Wzór: objętość (ml) × zawartość alkoholu ÷ 100 × 0,8. Zawartość różni się zależnie od produktu.', 'Czysty alkohol w typowych napojach', 'Piwo 5% 500 ml', 'Puszka chuhai 7% 350 ml', 'Puszka chuhai 7% 500 ml', 'Sake 15% 1 go (180 ml)'],
  },
  extra: {
    'keisha-warikan#1': ['Cztery kroki podziału schodkowego.', 'Kroki są zawsze te same. Jeśli zmieni się liczba osób, po prostu powtórz je po kolei.', 'Jak liczyć', 'Ustal łączne koszty', 'Ustal zniżkę organizatora', 'Rozłóż brakującą kwotę na pozostałych', 'Zaokrąglij w górę do ¥100, by było mniej drobnych'],
    'keisha-warikan#2': ['Przykład obliczeń: ¥30 000, 10 osób, 2 organizatorów płaci połowę.', 'Pozostałych 8 osób płaci ¥3 400, organizatorzy ¥1 700. Zbiera się ¥600 więcej.', 'Przykład obliczeń (¥30 000, 10 osób)', 'Podstawa: ¥30 000 ÷ 10 = ¥3 000', 'Organizatorzy za połowę: ¥1 500 × 2 = ¥3 000', 'Reszta: ¥30 000 − ¥3 000 = ¥27 000', '¥27 000 ÷ 8 = ¥3 375 → ¥3 400', 'Razem: 3 400×8 + 1 700×2 = ¥30 600'],
    'kanji-shukin-tips#1': ['Porównanie sposobów postępowania z resztą przy dzieleniu ¥10 000 na troje.', 'Te same ¥10 000 przy różnych zasadach zostawiają inny niedobór lub nadmiar.', 'Dzielimy ¥10 000 na trzy osoby', '¥10 000 ÷ 3 = ¥3 333,33…', 'W dół: ¥3 333 × 3 = ¥9 999 (brakuje ¥1)', 'W górę: ¥3 334 × 3 = ¥10 002 (¥2 za dużo)', 'Do ¥100: ¥3 400 × 3 = ¥10 200 (¥200 za dużo)'],
    'kanji-shukin-tips#2': ['Sposób zbierania pieniędzy, w którym nie płacisz z góry za wszystkich.', 'Najpierw ogłoś kwotę i wszystko zapisz, by później nie było problemów.', 'Sposób bez płacenia z góry za wszystkich', 'Przy rezerwacji zapytaj, czy można płacić osobno', 'Ogłoś wcześniej kwotę i sposób płatności', 'Zbierz w dniu spotkania albo wcześniej', 'Zapisz, kto ile zapłacił'],
    'joshi-futan#1': ['Ankieta o tym, jak płaci się za firmowe imprezy: po równo 37%, na koszt firmy 27%, płaci starszy 21%.', 'Ankieta Basement Ups (według cytowanego artykułu).', 'Kto płaci za firmową imprezę?', 'Podział rachunku', 'Na koszt firmy', 'Płaci starszy'],
    'joshi-futan#2': ['Przykład z mnożnikami: kierownicy ×1,5, młodsi ×0,8, organizatorzy ×0,5.', 'Ponieważ dzielimy przez sumę mnożników, te same kroki działają przy dowolnej liczbie osób.', 'Przykład obliczeń (¥30 000, 10 osób)', 'Suma: 2×1,5 + 6×0,8 + 2×0,5 = 8,8', 'Podstawa: ¥30 000 ÷ 8,8 ≈ ¥3 409', 'Kierownicy (×1,5) ≈ ¥5 114 → ¥5 200', 'Młodsi (×0,8) ≈ ¥2 727 → ¥2 800', 'Organizatorzy (×0,5) ≈ ¥1 705 → ¥1 800', 'Razem: 10 400 + 16 800 + 3 600 = ¥30 800'],
    'sekai-warikan#1': ['Przegląd tego, jak płaci się w różnych krajach.', 'Tylko ogólne tendencje. Nawet w jednym kraju zależy od pokolenia i sytuacji.', 'Jak zwykle się płaci', 'Korea: płaci starszy lub gospodarz (młodzi też dzielą)', 'Chiny: płaci zapraszający (gospodarz)', 'Niemcy: napiwek dobrowolny; rachunek zaokrągla się w górę', 'USA: napiwek dolicza się do ceny posiłku'],
    'sekai-warikan#2': ['Przykład obliczeń: podział amerykańskiego rachunku z napiwkiem na czworo.', 'Napiwek 18% to tylko przykład; rzeczywiste stawki zależą od miejsca.', 'Podział z napiwkiem (4 osoby, $100)', 'Posiłek: $100', 'Napiwek (np. 18%): $100 × 0,18 = $18', 'Razem: $100 + $18 = $118', 'Na osobę: $118 ÷ 4 = $29,50'],
    'going-dutch#1': ['Oś czasu wyrażenia «Dutch».', 'Teoria o wojnach XVII wieku to popularna historia bez dowodów.', 'Oś czasu «Dutch»', 'XVII w.: z wojen angielsko-holenderskich? (brak dowodów)', '1873: pierwsze «Dutch treat» (gazeta w USA)', '1914: odnotowane «go Dutch»', 'Dziś: «split the bill» też jest powszechne'],
    'warikan-rekishi#1': ['Lata od pierwszego zapisu każdego słowa do 2026 roku.', 'Liczone od roku pierwszego użycia wg słownika; słowa mogą być starsze.', 'Jak «stare» są słowa (do 2026)', 'Warimae: 2026 − 1737 = 289 lat', 'Warimae-kanjō: 2026 − 1867 = 159 lat', 'Warikan: 2026 − 1925 = 101 lat'],
    'nomanai-hito#1': ['Przykład obliczeń: zniżka ¥1 000 dla niepijących.', 'Zniżkę rozkłada się na pijących.', 'Przykład obliczeń (menu za ¥5 000, 12 osób)', 'Zniżka: ¥1 000 × 3 = ¥3 000', 'Dopłata na pijącego: ¥3 000 ÷ 9 ≈ ¥333', 'Pijący: 5 000 + 333 = ¥5 333 → ¥5 400', 'Niepijący: 5 000 − 1 000 = ¥4 000', 'Razem: 5 400×9 + 4 000×3 = ¥60 600'],
    'jun-arukoru#1': ['Czysty alkohol policzony ze wzoru.', 'Wzór: ml × zawartość (%) ÷ 100 × 0,8. Zawartość sprawdź na etykiecie.', 'Zastosowanie wzoru', 'Piwo 5% 500 ml: 500×5÷100×0,8 = 20 g', 'Chuhai 7% 350 ml: 350×7÷100×0,8 = 19,6 g', 'Chuhai 7% 500 ml: 500×7÷100×0,8 = 28 g', 'Sake 15% 180 ml: 180×15÷100×0,8 = 21,6 g'],
    'jun-arukoru#2': ['Przygotowania, by niepijący też mogli spokojnie uczestniczyć.', 'Najważniejsze jest, by nikogo nie namawiać do picia.', 'Jak zadbać o komfort niepijących', 'Napisz w zaproszeniu «dostępne są napoje bezalkoholowe»', 'Gdy usiądziecie, najpierw zapytaj każdego, co chce pić', 'Nie namawiaj do picia i nie dolewaj bez pytania', 'Ustal wcześniej zniżkę dla niepijących'],
    'kousei-haibun#0': ['Przykład D’Hondta: 6 miejsc dla 4 partii.', 'Podziel głosy przez 1, 2, 3 … i weź 6 największych wyników.', 'Przykład D’Hondta (6 miejsc)', 'A 10 000: 10 000 / 5 000 / 3 333 / 2 500 → 4 miejsca', 'B 4 500: 4 500 / (2 250) → 1 miejsce', 'C 3 000: 3 000 / (1 500) → 1 miejsce', 'D 1 000: (1 000) → 0 miejsc', 'Sześć największych: 10 000, 5 000, 4 500, 3 333, 3 000, 2 500'],
    'kousei-haibun#1': ['Kroki metody D’Hondta.', 'Jeśli wykonasz kroki, każdy dojdzie do tego samego wyniku.', 'D’Hondt w czterech krokach', 'Podziel liczbę każdej grupy przez 1, 2, 3 …', 'Ułóż wszystkie wyniki od największego do najmniejszego', 'Weź od góry tyle, ile jest do rozdania', 'Liczba, którą dostała każda grupa, to jej udział'],
    'kousei-haibun#2': ['Przykład obliczeń: 10 nagród dla 3 działów (12, 7 i 3 osoby).', 'Tutaj D’Hondt i metoda największej reszty dają tak samo 6, 3 i 1.', '10 nagród (A 12, B 7, C 3 osoby)', 'D’Hondt A: 12, 6, 4, 3, 2,4, 2 → 6', 'D’Hondt B: 7, 3,5, 2,33 → 3 / C: 3 → 1', 'Największa reszta: 22 ÷ 10 = 2,2 osoby na nagrodę', 'A 5,45 / B 3,18 / C 1,36 → 5, 3, 1', 'Ostatnia nagroda dla A (największa część ułamkowa ,45) → 6, 3, 1'],
    'kaihi-takasugi#0': ['Porównanie, ile razy cenę bazową płaci gość, gdy zmienia się nadwyżka.', 'Przykład: ¥30 000, 10 osób (1 organizator). Uwaga pojawia się od 1,2.', 'Ile razy cena bazowa?', 'Wszyscy po równo', 'Org. za darmo, nadwyżka ¥0', 'Org. za darmo, nadwyżka ¥3 000', 'Org. za darmo, nadwyżka ¥6 000'],
    'kaihi-takasugi#1': ['Przykład ceny bazowej i krotności.', 'Przy nadwyżce ¥3 000 goście płacą około 1,23 raza więcej niż cena bazowa.', 'Przykład obliczeń (¥30 000, 10 osób, organizator za darmo)', 'Cena bazowa: 30 000 ÷ 10 = ¥3 000', 'Nadwyżka ¥3 000: ¥33 000 dzielimy na 9', '33 000 ÷ 9 = ¥3 667 → ¥3 700', 'Krotność: 3 700 ÷ 3 000 ≈ 1,23', 'Powyżej 1,2, więc pojawia się uwaga'],
    'kaihi-takasugi#2': ['Co napisać w zaproszeniu.', 'Łatwiej przyjąć kwotę, gdy zna się powód.', 'Co napisać w zaproszeniu', 'Podaj łączne koszty i liczbę osób', 'Wspomnij o zniżce organizatora, jeśli jest', 'Podaj jednostkę zaokrąglenia (np. ¥100)', 'Jeśli jest nadwyżka, powiedz, na co pójdzie'],
  },
  articles: [
    {
      slug: 'keisha-warikan',
      title: 'Jak podzielić rachunek schodkowo: zniżka dla organizatora i zaokrąglanie, z przykładami',
      description: 'Czym jest podział schodkowy («keisha warikan»), jak krok po kroku policzyć go na prawdziwych liczbach, co zrobić z resztą po zaokrągleniu i jak stare jest słowo «warikan».',
      lead: 'Przy podziale schodkowym każdy płaci inną kwotę. Najczęściej zniżkę dostaje organizator (tzw. «kanji»).',
      sections: [
        { h: 'Czym jest podział schodkowy?', p: [
          'Przy zwykłym podziale wszyscy płacą tyle samo. Przy schodkowym kwota zależy od roli lub pozycji. Na przykład organizator, który zarezerwował miejsce i zebrał pieniądze, płaci mniej.',
          'Nie ma sztywnej reguły. «Organizator płaci połowę» lub «szef płaci 1,5 raza więcej» to typowe przypadki, ale ustalcie coś, z czym wszyscy czują się dobrze.',
        ] },
        { h: 'Kroki', p: [
          '(1) Ustal łączne koszty. (2) Ustal zniżkę organizatora. (3) Rozłóż niedobór powstały przez zniżkę na pozostałych uczestników. (4) Zaokrąglij w górę do ¥100 lub podobnej jednostki, by było mało drobnych.',
          'Krok (3) to ten, w którym ręczne liczenie najczęściej zawodzi, bo wynik rzadko wychodzi równo. Kalkulator tego unika.',
        ] },
        { h: 'Przykład: ¥30 000, 10 osób, 2 organizatorów płaci połowę', p: [
          'Kwota podstawowa to ¥30 000 ÷ 10 = ¥3 000. Jeśli 2 organizatorów płaci połowę (¥1 500), razem wnoszą tylko ¥3 000. Pozostałe ¥27 000 musi zapłacić pozostałych 8 osób: po ¥3 375.',
          'Po zaokrągleniu w górę do ¥100 pozostałych 8 osób płaci po ¥3 400, a organizatorzy po ¥1 700 (połowa, zaokrąglona tak samo). Razem ¥3 400 × 8 + ¥1 700 × 2 = ¥30 600, czyli o ¥600 więcej niż koszty.',
          'Zanim zaczniesz zbierać pieniądze, zdecyduj, co zrobić z tymi ¥600: przenieść na kolejne spotkanie czy zostawić organizatorowi.',
        ] },
        { h: 'Na co zwrócić uwagę', p: [
          'Powiedz wszystkim o zniżce przed zbieraniem pieniędzy, z krótkim uzasadnieniem; łatwiej będzie ją zaakceptować.',
          'Jeśli różnica jest duża, niektórzy uznają to za niesprawiedliwe. Po zniżce sprawdź, ile razy kwotę podstawową płacą pozostali. Kanji Warikan pokazuje tę proporcję w wyniku.',
        ] },
        { h: 'Nasze wyliczenia: ile więcej płacą inni, gdy organizator płaci połowę albo nic?', p: [
          'Kalkulatorem z tej strony przeliczyliśmy spotkanie po ¥4 000 na osobę (razem = ¥4 000 × liczba osób) z 1 organizatorem, z zaokrągleniem w górę do ¥100.',
          'Gdy organizator płaci połowę, pozostali płacili ¥4 600 przy 4 osobach (1,15×), ¥4 400 przy 6 (1,10×), ¥4 300 przy 10 (1,07×) i ¥4 200 przy 20 (1,05×). Gdy organizator nie płaci nic: ¥5 400 przy 4 (1,35×), ¥4 800 przy 6 (1,20×), ¥4 500 przy 10 (1,13×) i ¥4 300 przy 20 (1,07×).',
          'Różnicę naprawdę widać w małych grupach. Powyżej 10 osób nawet darmowy organizator dokłada każdemu tylko około ¥500.'
        ] },
        { h: 'Nasza zasada: powyżej 1,2× zmień rabat', p: [
          'Z powyższych liczb wynika, że przy darmowym organizatorze pozostali dochodzą do 1,2 raza kwoty bazowej, gdy grupa liczy 6 osób lub mniej. Wtedy ktoś może uznać, że to trochę za dużo — i trudno się dziwić.',
          'Zamiast „za darmo” daj połowę ceny albo podziel rolę organizatora na 2 osoby. Decydowanie z okiem na wskaźnik „ile razy kwota bazowa” w wyniku bardzo ułatwia rozmowę.'
        ] },
      ],
      tips: [
        { h: '«Warikan» to skrót od «warimae kanjo»', p: 'Słowniki podają, że «warikan» to skrót od «warimae kanjo». Pierwsze potwierdzone przykłady w Nihon Kokugo Daijiten mają pochodzić z 1737 roku dla «warimae», z 1867 dla «warimae kanjo» i z 1925 dla «warikan». Słowo jest więc starsze niż epoka Shōwa.' },
        { h: 'Zdecyduj, komu przypadnie reszta, zanim się pojawi', p: 'Gdy zaokrąglenie w górę zostawia kilkaset jenów, ludzie zaczynają pytać: «czyje to pieniądze?». Jedna linijka w ogłoszeniu o zbiórce — «reszta zostaje u organizatora» albo «przechodzi na następny raz» — zapobiega sporom.' },
      ],
      faq: [
        { q: 'Od ilu osób można dzielić schodkowo?', a: 'Od 2 osób. Im więcej osób, tym mniejszą część zniżki ponosi każda z nich.' },
        { q: 'Jak duża powinna być zniżka dla organizatora?', a: 'Nie ma reguły. Połowa lub za darmo to częste przykłady, ale zdecydujcie razem z uczestnikami.' },
        { q: 'Co zrobić z pieniędzmi, które zostały po zaokrągleniu w górę?', a: 'Zdecyduj przed zbieraniem. Można je przenieść na kolejne wydarzenie albo zostawić organizatorowi.' },
        { q: 'Czy podział stopniowany można policzyć w aplikacji lub narzędziu online?', a: 'Tak. W Kanji Warikan wpisujesz koszt, liczbę osób i rabat organizatora, a narzędzie podaje, ile płacą goście i organizatorzy, z zaokrągleniem do ¥100 lub podobnie. Bez rejestracji.' },
      ],
      sources: ['MoneyForward: pochodzenie słowa «warikan» (podaje lata pierwszego pojawienia się według Nihon Kokugo Daijiten; po japońsku)'],
    },
    {
      slug: 'kanji-shukin-tips',
      title: 'Pięć wskazówek, jak organizatorowi łatwiej zbierać pieniądze: zaokrąglanie i podział bez gotówki',
      description: 'Pięć wskazówek, jak ograniczyć resztę, drobne i płacenie z własnej kieszeni z góry. Cztery sposoby postępowania z resztą i wyniki ankiet o podziale bez gotówki.',
      lead: 'Zbieranie pieniędzy to to, czym organizatorzy martwią się najbardziej. Kilka drobnych nawyków może odciążyć.',
      sections: [
        { h: '1. Najpierw ustal zasadę zaokrąglania', p: [
          'Z resztą można postąpić na cztery sposoby: zaokrąglić w dół, w górę, niech organizator wyrówna albo podział schodkowy. ¥10 000 na 3 osoby daje ¥3 333,33…: w dół (¥3 333) brakuje ¥1, w górę (¥3 334) jest ¥2 za dużo.',
          'Różnica to od kilku do kilkuset jenów, ale jeśli wcześniej ustalono, kto ją ponosi i co zrobić z nadwyżką, zbieranie idzie znacznie gładziej.',
        ] },
        { h: '2. Zaokrąglaj do ¥100', p: [
          'Zaokrąglenie w górę do ¥100 prawie nie zostawia drobnych do wydania, ale zostaje kilkaset jenów. Napisz w ogłoszeniu, czy nadwyżka przechodzi na kolejne wydarzenie, czy zostaje u organizatora.',
        ] },
        { h: '3. Ogłoś kwotę z wyprzedzeniem', p: [
          'Jeśli podasz kwotę przed dniem spotkania, każdy może przygotować pieniądze. Jeśli zbierasz bez gotówki, od razu wyślij konto lub identyfikator płatności.',
        ] },
        { h: '4. Ogranicz płacenie z góry', p: [
          'Jeśli organizator płaci wszystko z góry, obciążenie jest duże, a on sam ponosi też ryzyko, że pieniądze nie wpłyną. Przy większych grupach zapytaj restaurację już przy rezerwacji, czy można płacić osobno.',
        ] },
        { h: '5. Zostaw liczenie i zapisy narzędziu', p: [
          'Podział schodkowy i zniżki łatwo policzyć błędnie na piechotę. Kalkulator podaje odpowiedź szybko i poprawnie. Jeśli zapiszesz w «Mojej stronie», kto ile zapłacił, następnym razem możesz to sprawdzić.',
        ] },
        { h: 'Nasze wyliczenia: o ile rośnie nadwyżka przy większym zaokrągleniu?', p: [
          'Dla grupy 10 osób przeliczyliśmy wszystkie koszty od ¥20 000 do ¥60 000 co ¥10 (bez rabatu, zaokrąglenie w górę). Średnia nadwyżka wyniosła ¥45 przy jednostce ¥10, ¥495 przy ¥100, ¥2 494 przy ¥500 i ¥4 994 przy ¥1 000.',
          'Przy 20 osobach średnio ¥995 przy ¥100 i ¥9 994 przy ¥1 000. Z grubsza średnia nadwyżka to „liczba osób × jednostka ÷ 2”. Zaokrąglanie do ¥1 000 ułatwia wydawanie reszty, ale nadwyżka może sięgnąć prawie ¥10 000, więc ustal wcześniej, na co pójdzie.'
        ] },
        { h: 'Mały trik: kwota kończąca się na 500 wymaga jednej monety reszty', p: [
          'Jeśli wszyscy płacą banknotami ¥1 000, przy ¥3 300 lub ¥4 300 trzeba wydać ¥700: 3 monety (jedna ¥500 i dwie ¥100). Przy ¥3 400 — 2. Przy ¥3 500 lub ¥4 500 wystarczy jedna moneta ¥500.',
          'Dla 10 osób wystarczy przygotować 10 monet po ¥500. Jeśli budżet ma trochę luzu, zaokrąglenie do ¥500 jest warte rozważenia.'
        ] },
      ],
      tips: [
        { h: 'Zbieranie bez gotówki wciąż jest nawykiem mniejszości', p: 'W ankiecie Ateam z 2022 roku (osoby od 15 lat, 645 odpowiedzi) 25,4% zapłaciło bez gotówki, przekazując pieniądze zbierającemu — mniej więcej 1 osoba na 4. Najczęstszym sposobem był indywidualny przelew przez PayPay.' },
        { h: 'Wyniki bardzo zależą od tego, kogo się pyta', p: 'W ankiecie z 2024 roku wśród pracowników SoftBank prawie 70% dzieliło rachunek przelewem PayPay. Natomiast Forbes JAPAN podał, że «ponad 80% nadal płaci gotówką». Różne grupy dają różne wyniki, więc nie zakładaj, że twoja grupa jest bezgotówkowa. Zostaw gotówkę jako opcję przy zbieraniu.' },
      ],
      faq: [
        { q: 'Lepiej zbierać wcześniej czy w dniu spotkania?', a: 'W dużej grupie zbieranie wcześniej przelewem może być łatwiejsze. W małej grupie wystarczy dzień spotkania. Wybierz według nastroju wydarzenia.' },
        { q: 'Co zrobić, jeśli ktoś nie płaci?', a: 'Zachowaj spokój i skontaktuj się z tą osobą prywatnie. Pomaga pokazanie rozbicia kwoty.' },
        { q: 'Jak najwygodniej zebrać pieniądze?', a: 'Podać kwotę z góry i zbierać przy wejściu albo poprosić o przelew aplikacją wcześniej. W obu przypadkach zaokrąglenie do ¥100 lub podobnie zmniejsza ilość reszty.' },
      ],
      sources: ['Ateam: ankieta o podziale bez gotówki (czerwiec 2022; po japońsku)', 'SoftBank News (29 stycznia 2024; po japońsku)', 'Forbes JAPAN: «Ponad 80% podziałów rachunku nadal gotówką» (po japońsku)', 'Curythm: postępowanie z resztą, porównanie 4 metod (po japońsku)'],
    },
    {
      slug: 'joshi-futan',
      title: 'Niech przełożeni płacą więcej na firmowych imprezach: ustalanie proporcji mnożnikami',
      description: 'Jak za pomocą mnożników ustalić, ile więcej płaci przełożony lub starszy kolega na firmowej imprezie, z przykładem obliczeń i wynikami ankiety o tym, jak płaci się za takie imprezy.',
      lead: 'Na firmowych imprezach przełożeni i starsi często płacą więcej. Nie ma sztywnej proporcji; oto kilka sposobów myślenia o niej.',
      sections: [
        { h: 'Nie ma sztywnej reguły', p: [
          'Żadne prawo ani zasada nie mówi, ile więcej powinien płacić przełożony. Zdecyduj według zwyczajów firmy i działu, kwoty i samopoczucia uczestników.',
        ] },
        { h: 'Mnożniki upraszczają obliczenia, gdy zmienia się liczba osób', p: [
          '(1) Ustal kwotę podstawową. (2) Dla każdej pozycji ustal, ile razy kwotę podstawową płaci. (3) Podziel koszty przez sumę mnożników. Gdy zmieni się liczba osób, po prostu powtórz te trzy kroki.',
          'Przykład: ¥30 000, 10 osób. 2 kierowników ×1,5, 6 młodszych pracowników ×0,8, 2 organizatorów ×0,5. Suma mnożników to 2×1,5 + 6×0,8 + 2×0,5 = 8,8. Kwota podstawowa to ¥30 000 ÷ 8,8 ≈ ¥3 409.',
          'Kierownicy płacą około ¥5 114, młodsi około ¥2 727, a organizatorzy około ¥1 705. Po zaokrągleniu w górę do ¥100: kierownicy ¥5 200, młodsi ¥2 800, organizatorzy ¥1 800. Razem ¥10 400 + ¥16 800 + ¥3 600 = ¥30 800, czyli o ¥800 więcej.',
        ] },
        { h: 'Nie przesadzaj z mnożnikami', p: [
          'Jeśli różnica jest duża, impreza staje się wydarzeniem, w którym uczestniczą tylko ci, których na to stać. Zaczynając od około ×1,2–1,5 dla kierowników, łatwiej coś skorygować. To przybliżona wskazówka, nie reguła.',
        ] },
        { h: 'Uprzedź wcześniej', p: [
          'Wyjaśnij powód kwot zarówno kierownikom, jak i młodszym z wyprzedzeniem. Dowiedzenie się dopiero przy rachunku utrudnia płacenie z chęcią.',
        ] },
        { h: 'Nasze wyliczenia: szef płaci 1,5×, a pozostali oszczędzają tylko ¥200', p: [
          'Przy kolacji za ¥40 000 dla 10 osób z 1 szefem podstawa to ¥4 000 na osobę. Przy 1,5× szef płaci ¥5 800, a pozostali ¥3 800; przy 2× — ¥7 300 i ¥3 700; przy 3× — ¥10 000 i ¥3 400.',
          'Szef dopłaca ¥1 800, ale każdy z pozostałych oszczędza tylko ¥200. Przy 5 osobach to ¥300, przy 20 — ¥100. W dużej grupie dopłata szefa to raczej gest niż obniżka, i od tego zależy, jak go o nią poprosić.'
        ] },
        { h: 'Dziękuj za to, co dzięki temu się udało, a nie za kwotę', p: [
          'Samo „dziękujemy za dopłatę” brzmi dość oficjalnie. Coś w rodzaju „dzięki Tobie nowi zapłacili tylko ¥3 800, a osoby z drugiego roku mogły spokojnie przyjść” trafia znacznie lepiej.',
          'Dobrze sprawdza się podział na 2 momenty: kilka słów organizatora na koniec spotkania i wiadomość następnego dnia.'
        ] },
      ],
      tips: [
        { h: 'Najczęściej firmowe imprezy opłaca się po równo', p: 'W ankiecie Basement Ups firmowe imprezy opłacano tak: po równo 37%, na koszt firmy 27%, płaci starszy 21% (w artykule, który ją przedstawia, nie ma daty). «Szef płaci za wszystkich» nie jest głównym schematem.' },
        { h: 'Nieco ponad połowa chciałaby, żeby przełożony ich poczęstował', p: 'W ankiecie Mynavi News z 2017 roku (303 osoby) 57,8% powiedziało, że chciałoby, aby przełożony ich zaprosił, a 42,2% odpowiedziało, że nie. Ponad 4 osoby na 10 tego nie oczekują. Nawet jeśli przełożony płaci więcej, utrzymanie kwoty na poziomie, za który łatwo powiedzieć «dziękuję», zmniejsza skrępowanie.' },
      ],
      faq: [
        { q: 'Ile razy więcej zwykle płaci przełożony?', a: 'Nie ma standardowej liczby. Są przykłady takie jak ×1,2–1,5, ale kieruj się zwyczajami swojej firmy.' },
        { q: 'Czy Kanji Warikan obsługuje mnożniki?', a: 'Kanji Warikan pozwala ustawić zniżkę organizatora i nadwyżkę. Pokazuje też, ile razy kwotę podstawową płacą pozostali.' },
        { q: 'Jak poprosić szefa, żeby zapłacił więcej?', a: 'Zwykle organizator pyta wcześniej: „Czy mógłbyś tym razem dołożyć trochę więcej?”. Propozycja mnożnika lub kwoty ułatwia decyzję.' },
      ],
      sources: ['Financial Field: «Mój podwładny został moim szefem…» (ankieta Basement Ups; po japońsku)', 'Mynavi News: «Czy chciałbyś, żeby przełożony cię zaprosił?» (2017; po japońsku)'],
    },
    {
      slug: 'sekai-warikan',
      title: 'Jak dzieli się rachunek na świecie: Korea, Chiny, Niemcy i USA',
      description: 'W Korei płaci starszy, w Chinach gospodarz, w Niemczech napiwek jest dobrowolny, a zaokrąglanie w górę zwyczajem, w USA napiwek się dolicza. Różnice kulturowe w płaceniu, ze źródłami.',
      lead: 'Choć dzielenie rachunku jest w Japonii normalne, wyobrażenia o tym, «kto płaci», bardzo się różnią na świecie. Przydatne przed podróżą służbową, studiami za granicą czy obiadem z zagranicznymi znajomymi.',
      sections: [
        { h: 'Korea: zwykle płacą starsi i gospodarze, ale to się zmienia', p: [
          'Firmową kolację w Korei nazywa się «hoesik». Według Korea JoongAng Daily nadal często zdarza się, że osoba starsza rangą lub gospodarz spotkania (zwłaszcza w biznesie) płaci za wszystkich.',
          'Tymczasem młodzi coraz częściej dzielą rachunek. Korea Times pisze, że pokolenie Z woli płacić tylko za to, co samo zamówiło, co może wydawać się chłodne starszym pokoleniom przyzwyczajonym do płacenia na zmianę.',
        ] },
        { h: 'Chiny: płaci gospodarz; dzielenie jest dla bliskich relacji', p: [
          'W Chinach zapraszający (gospodarz) szybko płaci, nie patrząc na kwotę, co świadczy o szczerości. Niektóre wyjaśnienia mówią, że dzielenie (AA) może uchodzić za wyrachowanie, chyba że jesteście bardzo bliskimi przyjaciółmi.',
          'Między przyjaciółmi często też zaprasza się na zmianę. W miastach takich jak Pekin i Szanghaj młodzi rzeczywiście dzielą rachunek, wspomagani funkcjami dzielenia w aplikacjach płatniczych. Różnice między miastami i pokoleniami są jednak duże, więc bezpieczniej nie uogólniać.',
        ] },
        { h: 'Niemcy: napiwek jest dobrowolny; zaokrąglanie w górę jest zwyczajem', p: [
          'Oficjalne informacje turystyczne Berlina mówią, że napiwek jest dobrowolny — to zwyczaj, nie obowiązek. Restauracje zwykle nie doliczają opłaty za obsługę do rachunku, więc w prostych restauracjach i kawiarniach zwyczajem jest zaokrąglanie w górę do następnej kwoty.',
        ] },
        { h: 'USA: napiwek dolicza się do ceny posiłku', p: [
          'W amerykańskich restauracjach napiwek dolicza się do ceny posiłku. W wielu miejscach procent napiwku można wybrać na ekranie płatności. «Gratuity» lub «service charge» mogą być już wliczone w rachunek, więc sprawdź.',
          'Przy dzieleniu rachunku ustalcie wcześniej, czy napiwek dzielicie po równo, czy proporcjonalnie do tego, co kto zjadł.',
        ] },
        { h: 'Nasze wyliczenia: kolacja za ¥48 000 dla 8 osób zapłacona jak w 4 krajach', p: [
          'Po równo, jak w Japonii, wychodzi ¥6 000 na osobę. Po doliczeniu 18% napiwku, jak w amerykańskiej restauracji, razem jest ¥56 640, czyli ¥7 080 na osobę; przy 20% — ¥7 200 na osobę.',
          'Jeśli 2 starsze osoby płacą po 1,5 udziału, jak bywa w Korei, płacą po ¥8 000, a pozostałe 6 — po ¥5 400. Jeśli każdy płaci za swoje zamówienie, jak w Niemczech, zależy to od tego, co kto zamówił. Ta sama kolacja może różnić się o ponad ¥1 000 na osobę w zależności od sposobu płacenia.'
        ] },
        { h: 'Ze znajomymi z zagranicy ustalcie to w pierwszym zdaniu', p: [
          'Z osobami z innej kultury płacenia najprościej umówić się zaraz po zajęciu miejsc. „Shall we split it evenly?” albo „Separate checks?” to łatwe pytania.',
          'W krajach z napiwkami powiedzenie od razu „dzielimy razem z napiwkiem” oszczędza ponownego liczenia na końcu.'
        ] },
      ],
      tips: [
        { h: 'W Chinach aplikacje pomagają dzielić rachunek', p: 'Chińskie aplikacje płatnicze mają funkcje dzielenia rachunku. Według wyjaśnień Alipay ma funkcję «AA», a WeChat funkcję dzielenia rachunku w czatach grupowych. Aplikacje obniżają psychologiczną barierę dzielenia.' },
        { h: 'Nawet w jednym kraju pokolenia się różnią', p: 'W Korei młodzi częściej dzielą rachunek, podobnie w chińskich miastach. Nie zakładaj, że «w tym kraju tak się robi»; zapytanie «osobno czy razem?» jest najbezpieczniejsze.' },
      ],
      faq: [
        { q: 'Czy dzielenie rachunku za granicą jest nieuprzejme?', a: 'To zależy od kraju i sytuacji. W Chinach z osobą, z którą nie jesteś blisko, można uniknąć dzielenia. W razie wątpliwości najpierw zapytaj o miejscowy zwyczaj.' },
        { q: 'Jak traktować napiwek przy dzieleniu rachunku?', a: 'Można go podzielić po równo albo według tego, co kto zjadł. Ustalenie tego wcześniej ułatwia płacenie.' },
        { q: 'Jak dzieli się rachunek w Korei?', a: 'Zwyczaj, że płaci osoba starsza albo zapraszająca, wciąż jest silny, choć podobno wśród młodszych dzielenie się upowszechnia. Zależy to od relacji, więc najbezpieczniej zapytać.' },
      ],
      sources: ['Korea JoongAng Daily: «I’ll get it. My treat!»', 'Korea Times: pokolenie Z dzieli dokładne koszty', 'eChineseLearning: kiedy płaci się «AA» (dzieli rachunek)', 'Berlin.de: napiwek', 'JAL Card: napiwek w USA (po japońsku)'],
    },
    {
      slug: 'going-dutch',
      title: 'Dlaczego dzielenie rachunku nazywa się «going Dutch»? Mit i to, co wiadomo',
      description: 'Pochodzenie «going Dutch». Czy popularna historia o obelzie z wojen angielsko-holenderskich ma dowody? Co mówią słowniki i źródła etymologiczne, prostym językiem.',
      lead: 'Po angielsku dzielenie rachunku to «going Dutch». Dlaczego akurat Holendrzy?',
      sections: [
        { h: 'Znaczenie: każdy płaci swoją część', p: [
          '«Dutch treat» i «going Dutch» oznaczają, że każdy płaci swoją część, zamiast by jedna osoba płaciła za wszystkich. Odpowiada to japońskiemu «warikan».',
        ] },
        { h: 'Popularna historia: wojny angielsko-holenderskie', p: [
          'Szeroko opowiadana historia mówi, że w wojnach XVII wieku między Anglią a Holandią Anglicy wyśmiewali Holendrów jako skąpców i tak powstało to wyrażenie. Atlas Obscura, magazyn internetowy, także przedstawia możliwość, że źródłem była ta rywalizacja.',
        ] },
        { h: 'Zdanie słowników: nie znaleziono dowodu', p: [
          'Dictionary.com podaje, że nie znalazł dowodów na poparcie tej historii. «Dutch treat» po raz pierwszy odnotowano w gazecie w stanie Missouri w 1873 roku, a najsilniejszy pogląd głosi, że to amerykańskie wyrażenie z XIX wieku. Formę czasownikową «go Dutch» odnotowano w 1914.',
          'Dictionary.com wyjaśnia, że «Dutch» może tu nie oznaczać mieszkańców Holandii, lecz «Pennsylvania Dutch» (imigrantów pochodzenia niemieckiego i szwajcarskiego). Inne źródło wyjaśnia, że «Dutch» używano w znaczeniu «niemiecki». Zdania są więc podzielone nawet co do tego, kogo «Dutch» dotyczy.',
        ] },
        { h: 'Uwaga o użyciu', p: [
          'W rozmowie z cudzoziemcami możesz powiedzieć «Let’s split the bill.» i nie musisz martwić się pochodzeniem wyrażenia.',
        ] },
        { h: 'Przykładowe wiadomości o zbieraniu pieniędzy po angielsku', p: [
          '„It comes to 3,800 yen each. Please pay me by Friday. Cash or PayPay is fine.” (Tyle wypada na osobę; zapłać mi do piątku, gotówką albo przez PayPay.)',
          'Jeśli organizatorzy mają rabat, dodaj powód, żeby nikt tego źle nie zrozumiał: „The organizers pay a little less, so it is 4,300 yen for everyone else.”'
        ] },
        { h: 'Jak powiedzieć po angielsku „podział stopniowany”?', p: [
          'Nie ma jednego słowa na podział, w którym każdy płaci inną kwotę. „Split it unevenly” albo „split it by ratio” dobrze oddają sens.',
          'Powiedzenie, ile udziałów ktoś płaci, np. „The boss pays 1.5 shares.”, jest konkretne i łatwe do zrozumienia.'
        ] },
      ],
      tips: [
        { h: 'Są też inne angielskie wyrażenia na to samo', p: '«Split the bill» i «Let’s split it» oznaczają po prostu podzielić rachunek i każdy je rozumie. Nie zawierają «Dutch», więc nie musisz martwić się etymologią.' },
        { h: 'Ostrożnie z zabawnymi etymologiami', p: 'Ciekawe historie o pochodzeniu słów łatwo się rozchodzą i często stają się powszechnym przekonaniem bez dowodów. Jak tu, redaktorzy słowników czasem piszą «brak dowodów». Dokładniej jest powiedzieć: «podobno istnieje teoria, że…».' },
      ],
      faq: [
        { q: 'Czy «Going Dutch» to obelga?', a: 'Jedna z teorii pochodzenia mówi, że wyrażenie wyśmiewało Holendrów, więc niektórzy zwracają na to uwagę. Prawdziwe pochodzenie jest nieznane, więc «split the bill» to bezpieczna alternatywa.' },
        { q: 'Od kiedy się tego używa?', a: 'Najstarszy przykład «Dutch treat» ma pochodzić z amerykańskiej gazety z 1873 roku, a «go Dutch» odnotowano w 1914.' },
        { q: 'Jakie jest najczęstsze angielskie wyrażenie na dzielenie rachunku?', a: '„Split the bill” jest najpopularniejsze. „Go Dutch” też jest zrozumiałe, ale niektórym wydaje się trochę staroświeckie.' },
      ],
      sources: ['Dictionary.com: going Dutch', 'Atlas Obscura: The Warlike Origins of «Going Dutch»', 'World Wide Words: Going Dutch'],
    },
    {
      slug: 'warikan-rekishi',
      title: 'Historia i pochodzenie «warikan»: od «kakushutsu» do «warikan»',
      description: 'Jak stare jest słowo «warikan»? Śledzimy je po latach pierwszego pojawienia się w słownikach: «kakushutsu» pod koniec okresu Muromachi, «warimae» w okresie Edo i «warikan» na początku epoki Shōwa.',
      lead: 'Słowo «warikan», którego używasz bez zastanowienia, to najnowsza forma słów sięgających okresu Muromachi (przed 1573 rokiem).',
      sections: [
        { h: 'Koniec okresu Muromachi: «kakushutsu»', p: [
          'Pod koniec okresu Muromachi (XVI wiek) to, że każdy wnosił trochę pieniędzy lub dóbr, nazywano «kakushutsu». Nie oznaczało to dzielenia po równo; każdy dawał tyle, ile mógł.',
        ] },
        { h: '1737: «warimae»', p: [
          'Według Nihon Kokugo Daijiten najstarszy przykład «warimae», oznaczającego równą część, pochodzi z 1737 roku — połowa okresu Edo. «Warimae» to część przypisana każdemu przy zbieraniu lub rozdzielaniu pieniędzy.',
        ] },
        { h: '1867: «warimae kanjo»; 1925: «warikan»', p: [
          'Najstarszy przykład «warimae kanjo» ma pochodzić z 1867 roku (ostatnie lata okresu Edo). Skrócona forma «warikan» ma pochodzić z 1925 roku (koniec epoki Taishō). Zapis «割り勘» miał się rozpowszechnić na początku epoki Shōwa.',
        ] },
        { h: 'Dzisiejsze «warikan» sięga około 100 lat wstecz', p: [
          'Słowo «warikan» można prześledzić do zapisów sprzed około 100 lat. Rok pierwszego pojawienia się w słowniku to jednak «najstarszy potwierdzony przykład», niekoniecznie rok, w którym słowo weszło do użycia. Mogło być używane wcześniej.',
        ] },
        { h: 'Policzyliśmy lata: ile trwało, zanim słowo się skróciło', p: [
          'Zestawiając najwcześniejsze przykłady ze słowników, od „warimae” (1737) do „warimae kanjo” (1867) minęło 130 lat, a stamtąd do „warikan” (1925) — 58 lat. W 2026 roku „warikan” ma 101 lat poświadczeń.',
          'Widać, jak długie słowo skraca się w użyciu. Dziś często zapisuje się je także katakaną.'
        ] },
        { h: 'Inne słowa na warikan i kiedy ich używać', p: [
          'Na podział po równo — „kinto-wari” lub „atama-wari”; na płacenie tylko za swoje — „jippi seisan” lub „kakuji barai”; na różne kwoty zależnie od roli — „keisha warikan”. Właściwe słowo zapobiega nieporozumieniom.',
          'W wiadomości o zbiórce samo „warikan” zwykle rozumie się jako „po równo”. Jeśli kwoty się różnią, napisz „podział stopniowany” na samym początku.'
        ] },
      ],
      tips: [
        { h: 'Teorii, że pochodzi od «dzielenia rachunku», nie udało się potwierdzić', p: 'Często spotyka się wyjaśnienie, że «warikan pochodzi od “dzielenia rachunku”», ale w zakresie, który sprawdziliśmy, nie znaleźliśmy stwierdzenia, które by je bezpośrednio potwierdzało. Słowniki podają, że to skrót od «warimae kanjo».' },
        { h: 'Od okresu Edo na tę samą ideę było kilka słów', p: 'To samo znaczenie wyrażano słowami «kakushutsu», «warimae» i «warimae kanjo», z drobnymi zmianami zależnie od epoki. Dzisiejszy podział schodkowy można uznać za nową formę, która dodaje różnice pozycji do idei równego podziału.' },
      ],
      faq: [
        { q: 'Czy dzielenie rachunku to wyłącznie japoński zwyczaj?', a: 'Nie. Angielski ma «going Dutch» i «split the bill». Kto płaci, zależy jednak od kraju.' },
        { q: 'Co oznacza «kan» w «warikan»?', a: 'Słowniki podają, że to skrócona forma «warimae kanjo», a «kan» uważa się za pochodzące od «kanjo» (rachunek).' },
        { q: 'Jakie inne słowa oznaczają warikan?', a: 'Popularne są „kinto-wari”, „atama-wari”, „kakuji barai”, „jippi seisan” i „keisha warikan”. Słowo dopasowane do metody zapobiega zamieszaniu przy zbieraniu pieniędzy.' },
      ],
      sources: ['MoneyForward: pochodzenie słowa «warikan» (podaje lata pierwszego pojawienia się według Nihon Kokugo Daijiten; po japońsku)'],
    },
    {
      slug: 'nomanai-hito',
      title: 'Jak powinni płacić niepijący: po równo, mniej albo osobny rachunek',
      description: 'Trzy sposoby płacenia przez niepijących na spotkaniu z alkoholem, z zaletami i wadami. W ankiecie ponad 30% było niezadowolonych ze sposobu płacenia na firmowych imprezach.',
      lead: 'Czy to uczciwe, gdy pijący i niepijący płacą tyle samo? Temat, z którym organizatorzy często się borykają.',
      sections: [
        { h: 'Trzy sposoby', p: [
          '(1) Wszyscy płacą po równo. Najprościej, ale niepijący często są niezadowoleni. (2) Niepijący płacą trochę mniej. Zniżka ¥500–1 000 jest częsta. (3) Napoje na osobnym rachunku. Uczciwie, bo każdy płaci za to, co wypił, ale jest więcej zachodu.',
        ] },
        { h: 'Przykład dla (2)', p: [
          'Przykład: menu z napojami bez limitu za ¥5 000 dla 12 osób (9 pije, 3 nie). 3 niepijących dostaje zniżkę ¥1 000. Razem płacą o ¥3 000 mniej, a 9 pijących dzieli tę różnicę. ¥3 000 ÷ 9 ≈ ¥333, więc pijący płacą ¥5 333, po zaokrągleniu w górę ¥5 400. Niepijący płacą ¥4 000.',
          'Razem ¥5 400 × 9 + ¥4 000 × 3 = ¥60 600, czyli o ¥600 więcej niż koszty ¥60 000.',
        ] },
        { h: 'Ustal wcześniej i napisz w zaproszeniu', p: [
          'Jeśli po imprezie ktoś powie «pijący powinni płacić więcej», będzie kłótnia. Jeśli w zaproszeniu jest linijka — «niepijący mają zniżkę ¥1 000» — uczestnicy mogą sami wybrać.',
        ] },
        { h: 'Nie namawiaj do picia', p: [
          'Powodów, by nie pić, jest wiele: organizm, prowadzenie auta, zdrowie. Nawet bez pytania o powód opcja «taniej» pomaga niepijącym uczestniczyć bez skrępowania.',
        ] },
        { h: 'Nasze wyliczenia: niepijący z rabatem 30% albo za pół ceny', p: [
          'Przy kolacji za ¥50 000 dla 10 osób, z zaokrągleniem do ¥100: przy 1 niepijącym z rabatem 30% pijący płacą ¥5 200, a on ¥3 600. Przy 2 — ¥5 400 i ¥3 700; przy 3 — ¥5 600 i ¥3 900.',
          'Za pół ceny przy 2 niepijących wychodzi ¥5 600 dla pijących i ¥2 800 dla nich; przy 3 — ¥5 900 i ¥2 900. Jeśli niepijących jest 3 lub więcej, rabat 30% zamiast połowy utrzymuje dopłatę pijących na poziomie około ¥600 na osobę.'
        ] },
        { h: 'Jedno zdanie do wiadomości', p: [
          '„Osoby niepijące płacą ¥3 600 (odjęliśmy część za napoje bez limitu).” Podanie kwoty razem z powodem sprawia, że nikt nie musi sam poruszać tematu.',
          'Każdy ma swoje powody, by nie pić. Napisanie po prostu „osoby niepijące” pozwala wybrać bez tłumaczenia się.'
        ] },
      ],
      tips: [
        { h: 'Ponad 30% było niezadowolonych ze sposobu płacenia na imprezach z alkoholem', p: 'W ankiecie pring z 2018 roku ponad 30% osób było niezadowolonych ze sposobu płacenia na firmowych imprezach, a zgłaszano problemy takie jak ludzie wychodzący bez zapłaty.' },
        { h: 'Niezadowolenie z «po równo także dla niepijących» nadal słychać', p: 'Artykuł Mynavi News z 2026 roku także przedstawiał niezadowolenie z tego, że niepijący płacą tyle, co pijący, oraz głosy tych, którzy nie mogą tego zaakceptować jako «przedłużenia pracy» (z artykułu nie dało się potwierdzić procentu). W przypadku chińskich bankietów też wskazuje się, że dzielenie po równo jest niesprawiedliwe z powodu dużego spożycia alkoholu i papierosów. To obawa przekraczająca granice.' },
      ],
      faq: [
        { q: 'Jak traktować osoby pijące tylko napoje bezalkoholowe?', a: 'W menu z napojami bez limitu są przykłady, w których osoby pijące tylko bezalkoholowe płacą nieco mniej. Organizator ustala różnicę i wpisuje ją w zaproszeniu.' },
        { q: 'A jeśli organizator pije najwięcej?', a: 'Rozpatrz zniżkę organizatora oddzielnie od różnic w ilości wypitego. Wpisanie obu w zaproszeniu ułatwia akceptację.' },
        { q: 'Czy niepijący płacą tyle samo przy pakiecie napojów bez limitu?', a: 'Wiele lokali liczy pakiet dla wszystkich, więc często wychodzi tyle samo. Jeśli to przeszkadza, pozostali mogą po trochu pokryć część niepijących.' },
      ],
      sources: ['Mynavi News (7 listopada 2026; po japońsku)', 'pring: ankieta o płaceniu na firmowych imprezach z alkoholem (2018; po japońsku)', 'eChineseLearning: kiedy płaci się «AA» (dzieli rachunek)'],
    },
    {
      slug: 'jun-arukoru',
      title: 'Liczenie napojów w «czystym alkoholu»: 500 ml piwa to około 20 g, a puszka chuhai?',
      description: 'Jeden drink to nie zawsze jeden drink. Japońskie Ministerstwo Zdrowia, Pracy i Opieki Społecznej liczy alkohol w gramach czystego alkoholu. Wzór i przykłady dla piwa, chuhai i sake.',
      lead: 'Rząd nie liczy napojów w szklankach, lecz w gramach czystego alkoholu. Oto mało znane obliczenie.',
      sections: [
        { h: 'Czym jest «czysty alkohol»?', p: [
          'Wytyczne Ministerstwa Zdrowia, Pracy i Opieki Społecznej dotyczące picia z dbałością o zdrowie mówią, że ważne jest zwracanie uwagi na ilość czystego alkoholu w napoju i wyznaczenie własnego limitu.',
          'Wzór to: objętość (ml) × zawartość alkoholu (%) ÷ 100 × 0,8. Liczba 0,8 to gęstość alkoholu.',
        ] },
        { h: 'Policzmy', p: [
          '500 ml piwa 5% to 500 × 5 ÷ 100 × 0,8 = 20 g. Wytyczne podają tę samą wartość jako przykład.',
          'Tym samym wzorem puszka chuhai 350 ml 7% to około 19,6 g, puszka 500 ml 7% to 28 g, a jedno go (180 ml) sake 15% to około 21,6 g. To wartości policzone ze wzoru; zawartość różni się zależnie od produktu, więc sprawdź etykietę.',
        ] },
        { h: 'Wytyczne ministerstwa', p: [
          'Wytyczne mówią, że średnia dzienna ilość czystego alkoholu 40 g lub więcej u mężczyzn albo 20 g lub więcej u kobiet zwiększa ryzyko chorób związanych ze stylem życia.',
          'To nie jest granica «do tego miejsca jest bezpiecznie» i nie wskazuje osobistej tolerancji. Działanie zależy od wieku, płci i organizmu.',
        ] },
        { h: 'O czym powinien pamiętać organizator', p: [
          'Narodowy plan podstawowy Japonii zaleca, by nie namawiać do picia osób, które zwykle nie piją.',
          'Molestowanie związane z alkoholem może zdarzyć się bez złych zamiarów, a przymuszanie do picia prowadziło do ostrych zatruć alkoholem, a nawet zgonów. Zapytanie najpierw o napoje bezalkoholowe uspokaja niepijących i to część zadania organizatora.',
        ] },
        { h: 'Szybka tabela: ile gramów ma jeden napój?', p: [
          'Przy założonych objętościach i mocy oraz wzorze „ml × moc × 0,8”: średnie piwo z beczki (350 ml, 5%) to 14,0 g, highball lub cytrynowy sour (350 ml, 7%) — 19,6 g, jedno go sake (180 ml, 15%) — 21,6 g, kieliszek wina (120 ml, 12%) — 11,5 g.',
          'Objętość i moc różnią się w zależności od lokalu, więc to wartości orientacyjne. Mimo to widać, że piwo i sour różnią się 1,4 raza.'
        ] },
        { h: 'Przy którym napoju dochodzi się do 20 g?', p: [
          'Przyjmując 20 g za granicę: to około 1,4 średniego piwa, mniej więcej 1 highball lub sour, a sake przekracza ją już w jednym go.',
          'Trzy lub cztery napoje w 2-godzinnym pakiecie bez limitu dają około 40 g, niezależnie od rodzaju. Pomaga, gdy organizator ułatwia zamawianie napojów bezalkoholowych.'
        ] },
      ],
      tips: [
        { h: '«Jeden drink» może zawierać 1,4 raza więcej', p: 'Przy tych samych 500 ml piwo 5% to 20 g, a chuhai 7% to 28 g. Ponieważ 28 ÷ 20 = 1,4, alkoholu jest 1,4 raza więcej. Na imprezie z napojami bez limitu patrzenie na zawartość zamiast na liczbę szklanek pomaga nie przesadzić.' },
        { h: '«0,8» ma związek z wagą', p: 'Liczba 0,8 we wzorze to gęstość alkoholu (jego waga w porównaniu z wodą o tej samej objętości). Gramy mierzą wagę alkoholu, to inne liczenie niż mililitry, które pijesz.' },
      ],
      faq: [
        { q: 'Jak policzyć czysty alkohol?', a: 'Objętość (ml) × zawartość (%) ÷ 100 × 0,8. Na przykład 500 ml piwa 5% to 20 g.' },
        { q: 'Czy 40 g dla mężczyzn i 20 g dla kobiet to bezpieczne ilości?', a: 'Nie. To średnie dzienne ilości, po osiągnięciu lub przekroczeniu których ryzyko chorób związanych ze stylem życia ma rosnąć. To nie jest bezpieczna ilość ani osobista tolerancja.' },
        { q: 'Co zrobić, jeśli ktoś na imprezie nie pije?', a: 'Nie namawiaj do picia i zadbaj o napoje bezalkoholowe. Działanie zależy od organizmu, więc nikogo nie zmuszaj.' },
        { q: 'Ile czystego alkoholu ma jeden highball?', a: 'Przy 350 ml i 7% około 19,6 g. Zależy to od wielkości szklanki i mocy, więc traktuj to orientacyjnie.' },
      ],
      sources: ['Ministerstwo Zdrowia, Pracy i Opieki Społecznej: wytyczne dotyczące picia z dbałością o zdrowie (po japońsku)'],
    },
    {
      slug: 'kousei-haibun',
      title: 'Jak podzielić to, co nie dzieli się równo: metoda D’Hondta z wyborów dla nagród',
      description: 'Dzielenie nagród lub pieniędzy proporcjonalnie do wielkości grup prawie nigdy nie wychodzi równo. Wypróbowaliśmy metodę D’Hondta i metodę największej reszty, którymi rozdziela się mandaty w wyborach.',
      lead: 'Chcesz rozdać 10 nagród bingo trzem działom różnej wielkości. Sposób rozdzielania mandatów w wyborach może pomóc.',
      sections: [
        { h: 'Wybory też mają problem «nie dzieli się równo»', p: [
          'W reprezentacji proporcjonalnej mandaty przyznaje się według głosów, ale liczby prawie nigdy nie dzielą się równo. Dlatego stosuje się ustalony sposób obliczeń.',
          'Izba Reprezentantów i Izba Radców Japonii stosują metodę D’Hondta do mandatów proporcjonalnych.',
        ] },
        { h: 'Jak działa D’Hondt', p: [
          'Podziel liczbę każdej grupy przez 1, 2, 3 i tak dalej, a mandaty przyznawaj największym wynikom (ilorazom), aż się skończą.',
          'W przykładzie wyborczym rozdzielenie 6 mandatów między cztery partie z 10 000, 4 500, 3 000 i 1 000 głosów daje 4, 1, 1 i 0 mandatów.',
        ] },
        { h: 'Rozdajemy 10 nagród', p: [
          'Załóżmy, że dział A ma 12 osób, B 7 i C 3 (razem 22), a nagród jest 10. Według D’Hondta A dostaje 6, B dostaje 3, a C dostaje 1.',
          'W metodzie największej reszty dzieli się przez liczbę osób na nagrodę (22 ÷ 10 = 2,2), rozdaje części całkowite, a pozostałe oddaje największym resztom. W tym przykładzie też wychodzi 6 dla A, 3 dla B i 1 dla C.',
        ] },
        { h: 'Metoda może zmienić wynik', p: [
          'Metoda największej reszty jest znana z dziwnego efektu: zwiększenie sumy może zmniejszyć udział jednej grupy («paradoks Alabamy»).',
          'Ustal i ogłoś metodę przed rozdaniem, a potem nie będzie sporów.',
        ] },
        { h: 'Nasze wyliczenia: 5 nagród dla drużyn 6-, 3- i 1-osobowej', p: [
          'Metodą D’Hondta drużyna 6-osobowa dostaje 4, 3-osobowa 1, a 1-osobowa 0. Metodą największych reszt wychodzi 3, 2 i 0. Przy tej samej liczbie osób udział środkowej drużyny zmienia się zależnie od metody.',
          'Metoda D’Hondta lekko faworyzuje duże drużyny. Ustalenie metody z góry zmniejsza liczbę pretensji do wyniku.'
        ] },
        { h: 'Nasze wyliczenia: podział ¥900 nadwyżki między 3 działy', p: [
          'Dla działów liczących 12, 7 i 3 osoby podzieliliśmy dziewięć monet ¥100 według liczby osób. I D’Hondt, i największe reszty dają ¥500, ¥300 i ¥100.',
          'Taki podział proporcjonalny lepiej przekonuje małe działy niż ogólnikowe „nadwyżka idzie na after dużego zespołu”.'
        ] },
      ],
      tips: [
        { h: 'D’Hondt nosi nazwisko belgijskiego uczonego', p: 'Metoda nosi nazwisko belgijskiego prawnika Victora D’Hondta. Podobno zaproponował ją w 1899 roku, a w następnym roku użyto jej w wyborach do belgijskiej izby niższej.' },
        { h: 'Można jej użyć też do reszty pieniędzy', p: 'Gdy kilku organizatorów dzieli nadwyżkę po zaokrągleniu w górę do ¥100, działa ta sama idea. Potraktuj udział obciążenia każdej osoby jak «głosy», a będziesz mieć uzasadniony sposób podziału.' },
      ],
      faq: [
        { q: 'Czym jest metoda D’Hondta?', a: 'Dzieli się liczbę każdej grupy przez 1, 2, 3 … i przyznaje największym wynikom. Stosuje się ją w wyborach proporcjonalnych w Japonii.' },
        { q: 'Czym różni się od metody największej reszty?', a: 'Metoda największej reszty dzieli przez standardową kwotę, rozdaje części całkowite, a pozostałe oddaje największym resztom. Wyniki mogą się zgadzać albo nie.' },
        { q: 'Co zrobić, gdy rachunek nie dzieli się równo?', a: 'Zwykle zaokrągla się do ¥100 lub podobnie i ustala, na co idzie nadwyżka. Jeśli trzeba ją podzielić między kilka grup, sprawdzi się metoda D’Hondta i podobne.' },
      ],
      sources: ['Komisja Wyborcza Prefektury Shimane: rozdział mandatów metodą D’Hondta (po japońsku)', 'Seijiyama: metoda D’Hondta dla mandatów proporcjonalnych (po japońsku)', 'All About: jak rozdziela się mandaty proporcjonalne (po japońsku)'],
    },
    {
      slug: 'kaihi-takasugi',
      title: 'Jak sprawdzić, czy twoja składka nie jest za wysoka: krotności ceny bazowej, dane z ankiet i co napisać w zaproszeniu',
      description: 'Sposób sprawdzenia, czy składka nie jest za wysoka, przez pytanie «ile razy cena bazowa?», z przykładami obliczeń. Do tego ankieta o firmowych imprezach i co napisać w zaproszeniu.',
      lead: 'Gdy organizator wlicza nadwyżkę lub zniżkę, kwota pozostałych trochę rośnie. Oto sposób sprawdzenia liczbami, czy nie posunięto się za daleko.',
      sections: [
        { h: 'Oceniaj «za wysoko» po stosunku do ceny bazowej', p: [
          'Tutaj łączne koszty podzielone przez łączną liczbę osób nazywamy «ceną bazową». Patrząc, ile razy cenę bazową płaci każdy gość, od razu widać wielkość dopłaty.',
          'Kanji Warikan pokazuje uwagę, gdy ta krotność osiąga 1,2 lub więcej. To wskazówka, którą sami ustaliliśmy, a nie standard prawny ani oparty na ankiecie.',
        ] },
        { h: 'Przykład: ¥30 000, 10 osób, przy zmieniającej się nadwyżce', p: [
          'Dla ¥30 000 i 10 osób (1 organizator) cena bazowa to ¥30 000 ÷ 10 = ¥3 000. Jeśli organizator nie płaci, a nadwyżka wynosi ¥0, ¥3 000 lub ¥6 000, każdy gość płaci ¥3 400, ¥3 700 lub ¥4 000 (zaokrąglone w górę do ¥100).',
          'Krotności to 3 400 ÷ 3 000 ≈ 1,13, 3 700 ÷ 3 000 ≈ 1,23 i 4 000 ÷ 3 000 ≈ 1,33. Nawet przy zerowej nadwyżce to, że organizator nie płaci, podnosi kwotę pozostałych do około 1,13 raza.',
        ] },
        { h: 'Dane z ankiet też pomagają', p: [
          'W ankiecie pring z 2018 roku średnia «pożądana» składka na firmową imprezę wynosiła ¥2 636 dla zwykłych pracowników i ¥16 186 dla kierowników działów i wyżej. Ankieta wskazała też dużą różnicę w stosunku do tego, ile ludzie faktycznie płacili.',
          'Podano również, że ponad 30% było niezadowolonych ze sposobu płacenia na firmowych imprezach. Ankieta ma jednak około ośmiu lat i zależy od rodzaju imprezy. Nie pokazuje dzisiejszej typowej ceny, więc traktuj ją jako jeden z wielu punktów odniesienia.',
        ] },
        { h: 'Wpisz rozbicie w zaproszeniu', p: [
          'Gdy słychać samą kwotę, wydaje się droga. Dodanie linijki o zniżce organizatora lub o tym, na co pójdzie nadwyżka, zwiększa szansę, że zostanie zaakceptowana.',
          '«Wiadomość do uczestników» w Kanji Warikan (wersja japońska) automatycznie wpisuje zniżkę organizatora, jednostkę zaokrąglenia i to, o ile więcej niż koszty się zbiera.',
        ] },
        { h: 'Nasze wyliczenia: największy zysk, przy którym nie przekracza się 1,2×', p: [
          'Przy 1 organizatorze i bez rabatu szukaliśmy największego zysku, przy którym pozostali płacą najwyżej 1,2 raza kwotę bazową: ¥6 000 przy ¥30 000 i 10 osobach, ¥4 000 przy ¥20 000 i 5, ¥10 000 przy ¥50 000 i 10 oraz ¥20 000 przy ¥100 000 i 20.',
          'Za każdym razem wychodziło dokładnie 20% kosztów. „Zysk organizatora do 20% kosztów” to wygodna zasada przy ustalaniu składki.'
        ] },
        { h: 'Jak napisać, żeby nikt nie powiedział „wziąłeś za dużo”', p: [
          'Dopisz rozbicie w nawiasie: „Składka ¥3 300 (lokal ¥30 000 + ¥3 000 za trud organizatora, podzielone na 10)”.',
          'Powiedzenie tego od razu jest dla wszystkich dużo przyjemniejsze niż nadwyżka odkryta później.'
        ] },
      ],
      tips: [
        { h: 'Ta sama nadwyżka waży więcej przy mniejszej liczbie osób', p: 'Nadwyżka ¥3 000 podzielona na 9 gości to około ¥333 na osobę, ale na 4 osoby to ¥750. Na małych spotkaniach ta sama nadwyżka daje większą krotność; dlatego najpierw patrz na krotność.' },
        { h: 'Krotność to sygnał «uwaga», a nie zakaz', p: 'Powyżej 1,2 raza nie znaczy, że nie wolno. Jeśli wcześniej wyjaśniłeś powód i wszyscy się zgadzają, jest w porządku. Ważne, by wyjaśnić przed zbieraniem.' },
      ],
      faq: [
        { q: 'Do jakiej krotności jest to dopuszczalne?', a: 'Nie ma sztywnego standardu. Kanji Warikan pokazuje uwagę od 1,2, ale to tylko wskazówka. Ważne jest wyjaśnienie powodu z wyprzedzeniem.' },
        { q: 'Czym jest cena bazowa?', a: 'To łączne koszty podzielone przez łączną liczbę osób. Kanji Warikan zaokrągla ją w górę do jednostki takiej jak ¥100 i na tej podstawie liczy krotność.' },
        { q: 'Jaka nadwyżka jest normalna?', a: 'Nie ma ustalonej wartości. Najpierw policz z nadwyżką ¥0, a potem sprawdź, ile razy cena bazowa wynosi dopłata.' },
        { q: 'Ile organizator może wziąć za swój trud?', a: 'Nie ma reguły. Według wyliczeń tej strony, jeśli pozostali mają płacić najwyżej 1,2 raza kwotę bazową, górną granicą zysku jest 20% kosztów.' },
      ],
      sources: ['Raport z ankiety o firmowych imprezach z alkoholem (pring, 2018, przez @Press; po japońsku)'],
    },
  ],
};

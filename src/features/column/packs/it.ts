import type { LangPack } from '../types';
import { demoNums } from './util';

const n = demoNums('it');

/** Italiano. I contenuti si limitano a ciò che dicono le fonti citate; gli esempi sono calcolati in yen (¥) e arrotondati per eccesso a ¥100. */
export const PACK: LangPack = {
  ui: {
    brand: 'Kanji Warikan', crumbHome: 'Kanji Warikan', crumbCol: 'Articoli', crumbLabel: 'Percorso di navigazione',
    tips: 'Da sapere', faq: 'Domande frequenti', src: 'Fonti', more: 'Articoli correlati', use: 'Apri il calcolatore', all: 'Tutti gli articoli', read: 'Leggi l’articolo',
    checked: (d) => `Controllato il ${d}. Cifre e regole possono cambiare. Per questioni fiscali o legali rivolgetevi anche a un professionista o a una fonte ufficiale. I grafici sono stati realizzati per questa pagina.`,
    idxTitle: 'Guide per chi organizza gli eventi', idxDesc: 'Guide per chi organizza: conto diviso a scaglioni, coefficienti per i superiori, come si paga nei vari paesi, l’origine di «going Dutch» e altro. Con le fonti.',
    idxLead: 'Le fonti sono indicate in fondo a ogni articolo. Sono esempi, non regole: decidete insieme al vostro gruppo. Gli esempi sono calcolati in yen giapponesi (¥) perché il sito nasce in Giappone.',
    faqTitle: 'Domande frequenti: dividere il conto e raccogliere i soldi', faqDesc: 'Risposte alle domande frequenti su come dividere il conto, raccogliere i soldi e arrotondare, e su come usare Kanji Warikan. Ogni articolo ha le sue fonti.',
    faqLead: 'Le domande più frequenti di chi organizza su come dividere il conto e raccogliere i soldi. I dettagli sono in ogni articolo.', faqTool: 'Su questo strumento', faqBy: 'Domande dai singoli articoli',
    related: 'Correlati', footer: 'Articoli e domande frequenti',
  },
  toolFaq: [
    { q: 'Kanji Warikan è gratuito?', a: 'Sì, è gratuito.' },
    { q: 'Che cosa calcola?', a: 'Calcola la divisione del conto a scaglioni, in cui ognuno paga una cifra diversa. Supporta uno sconto per chi organizza e l’arrotondamento per eccesso all’unità che scegliete.' },
    { q: 'Posso usare il risultato così com’è?', a: 'È solo un esempio di come dividere. Mettetevi d’accordo con il gruppo sullo sconto e su cosa fare con i soldi in più.' },
  ],
  links: [['keisha-warikan', 'Come dividere il conto a scaglioni'], ['kanji-shukin-tips', 'Cinque consigli per raccogliere i soldi'], ['kaihi-takasugi', 'Come capire se la quota è troppo alta'], ['sekai-warikan', 'Come si paga nel mondo']],
  dict: {
    warnMore: 'Come capire se la quota è troppo alta',
    nav: { guide: 'Come si usa', calc: 'Come si calcola' },
    guidePage: {
      title: 'Come si usa | Kanji Warikan', description: 'Guida passo passo al calcolatore per chi organizza, spiegata sulla schermata reale.',
      h1: 'Come si usa', lead: 'Il riquadro rosso indica a cosa si riferisce ogni passo. Toccate una zona qualsiasi oppure premete «Avanti» per vederli tutti.',
      pins: ['Inserite la spesa totale. «Arrotonda a» imposta l’unità a cui vengono arrotondati gli importi.', 'Con + e − impostate il numero totale di persone (organizzatori compresi) e il numero di organizzatori.', 'Scegliete l’avanzo che gli organizzatori desiderano: per ciascun organizzatore o in totale per tutti.', 'Scegliete lo sconto per l’organizzatore: 30%, metà, gratis o una percentuale a piacere. Toccate di nuovo per toglierlo.', 'Premete «Calcola» per vedere il risultato.', 'Vedrete quanto pagano ospiti e organizzatori, il totale raccolto e l’avanzo. Per importi alti compare una piccola nota.'],
      tryIt: 'Apri il calcolatore', done: '✓ Questi erano tutti i passi', nav: ['Passo ', '◀ Indietro', 'Avanti ▶'],
    },
    calcPage: {
      title: 'Come si calcola | Kanji Warikan', description: 'Come Kanji Warikan stabilisce la quota di ciascuno, spiegato con grafici e un esempio.',
      h1: 'Come si calcola', lead: 'Cerchiamo la cifra più piccola per ospite con cui si raccoglie comunque la somma necessaria.',
      stepsH: 'Quattro passi',
      steps: ['Stabilire la somma necessaria\nspesa + avanzo desiderato', 'Aumentare la cifra dell’ospite\ndi un’unità di arrotondamento alla volta', 'Calcolare la cifra dell’organizzatore\ncifra ospite × (1 − sconto)\narrotondata per difetto', 'Prendere la prima cifra ospite\ncon cui si raccoglie abbastanza'],
      legend: { cost: 'Spesa', profit: 'Avanzo', guest: 'Cifra ospite', org: 'Cifra organizzatore' },
      exH: 'Esempio', exIntro: `Spesa ${n.E}, 10 persone (1 organizzatore), l’organizzatore non paga, avanzo ${n.P}`,
      barCaption: 'Raccolto = spesa + avanzo',
      exRows: [`Servono: ${n.E} + ${n.P} = ${n.need}`, `9 ospiti × ${n.prev} = ${n.prevSum} → non basta`, `9 ospiti × ${n.g} = ${n.gSum} → basta!`, `L’organizzatore paga ${n.f(0)}. Avanzo = ${n.gSum} − ${n.E} = ${n.profit}`],
      noteH: 'Da sapere', notes: ['Non resterai mai sotto il costo.', 'Poiché gli importi vengono arrotondati all’unità scelta, l’avanzo può risultare un po’ più alto di quello inserito.'],
    },
  },
  fig: {
    keisha: ['Grafico a barre per 10 persone: 2 organizzatori pagano ¥1.700 a testa, gli altri 8 ¥3.400 a testa.', '¥30.000 per 10 persone, 2 organizzatori a metà prezzo (arrotondato per eccesso a ¥100).', 'Importo a persona (¥30.000 / 10 persone)', 'Org.', '2 organizzatori = metà / gli altri 8 = uguale'],
    shukin: ['Dividere ¥10.000 tra 3 persone: per difetto ¥3.333 (manca ¥1); per eccesso ¥3.334 (¥2 in più).', '¥10.000 ÷ 3 = ¥3.333,33… Decidete prima come trattare il resto.', '¥10.000 ÷ 3 persone: il resto', 'Per difetto', '¥3.333 × 3', '= ¥9.999 (manca ¥1)', '→ l’organizzatore anticipa ¥1', 'Per eccesso', '¥3.334 × 3', '= ¥10.002 (¥2 in più)', '→ tenere / prossima volta'],
    joshi: ['Sondaggio su come si pagano le cene aziendali: conto diviso 37%, a spese dell’azienda 27%, paga il più anziano 21%.', 'Come si paga una cena aziendale (sondaggio di Basement Ups; l’articolo non indica la data).', 'Come si paga una cena aziendale?', 'Conto diviso', 'A spese dell’azienda', 'Paga il più anziano'],
    world: ['Come quattro paesi gestiscono il conto. Corea: di solito paga il più anziano. Cina: paga chi ospita. Germania: la mancia è facoltativa, arrotondare è comune. USA: la mancia si aggiunge.', 'Dipende dal paese, dalla generazione e dall’occasione. Sono solo tendenze.', 'Corea', 'Pagano gli anziani / chi ospita', 'I giovani dividono più spesso', 'Cina', 'Di solito paga chi ospita', 'Dividere: tra amici stretti', 'Germania', 'La mancia è facoltativa', 'Arrotondare è comune', 'USA', 'La mancia si aggiunge al conto', 'Controllate se è già inclusa'],
    dutch: ['Due teorie a confronto. Non è stata trovata alcuna prova per la teoria dell’insulto nata dalle guerre anglo-olandesi; un’origine dal gergo americano dell’Ottocento è ritenuta più probabile.', '«Dutch treat» è attestato per la prima volta nel 1873 e «go Dutch» nel 1914.', 'La storia diffusa', 'Un insulto nato dalle', 'guerre anglo-olandesi', '→ nessuna prova trovata', 'La tesi più probabile', 'Gergo americano dell’Ottocento', 'Prima apparizione in un giornale del 1873', '→ il significato di «Dutch» è discusso'],
    history: ['Cronologia: «kakushutsu» alla fine del periodo Muromachi, «warimae» nel 1737, «warimae kanjo» nel 1867, «warikan» nel 1925.', 'Gli anni sono i più antichi esempi confermati in un grande dizionario giapponese, non necessariamente l’inizio dell’uso della parola.', 'XVI sec.', 'kakushutsu', '1737', 'warimae', '1867', 'warimae kanjo', '1925', 'warikan', '«Warikan» è l’abbreviazione di «warimae kanjo»'],
    nomanai: ['Tre modi: tutti pagano uguale, chi non beve paga un po’ meno, oppure le bevande si conteggiano a parte.', 'Non esiste un’unica risposta giusta. Decidete prima e scrivetelo nell’invito.', 'Uguale per tutti', 'Semplice', 'ma può causare lamentele', 'Più economico per chi non beve', 'Sconto di ¥500–1.000', 'Annunciarlo prima', 'Bevande a parte', 'Ognuno paga quello che beve', 'Più fastidioso'],
    alcohol: ['Esempi di alcol puro: 500 ml di birra al 5% sono 20 g, 350 ml di chuhai al 7% sono 19,6 g, 500 ml di chuhai al 7% sono 28 g e un go (180 ml) di sake al 15% è 21,6 g.', 'Formula: volume (ml) × gradazione ÷ 100 × 0,8. La gradazione varia a seconda del prodotto.', 'Alcol puro nelle bevande comuni', 'Birra 5% 500 ml', 'Lattina di chuhai 7% 350 ml', 'Lattina di chuhai 7% 500 ml', 'Sake 15% 1 go (180 ml)'],
  },
  extra: {
    'keisha-warikan#1': ['I quattro passi della divisione a scaglioni.', 'I passi sono sempre gli stessi. Se cambia il numero di persone, ripeteteli in ordine.', 'Come si calcola', 'Stabilire la spesa totale', 'Stabilire lo sconto dell’organizzatore', 'Distribuire l’ammanco agli altri', 'Arrotondare per eccesso a ¥100 per avere meno resto'],
    'keisha-warikan#2': ['Esempio di calcolo: ¥30.000, 10 persone, 2 organizzatori a metà prezzo.', 'Gli altri 8 pagano ¥3.400 e gli organizzatori ¥1.700. Si raccolgono ¥600 in più.', 'Esempio di calcolo (¥30.000, 10 persone)', 'Base: ¥30.000 ÷ 10 = ¥3.000', 'Organizzatori a metà: ¥1.500 × 2 = ¥3.000', 'Rimanente: ¥30.000 − ¥3.000 = ¥27.000', '¥27.000 ÷ 8 = ¥3.375 → ¥3.400', 'Totale: 3.400×8 + 1.700×2 = ¥30.600'],
    'kanji-shukin-tips#1': ['Confronto di come trattare il resto quando si dividono ¥10.000 per tre.', 'Gli stessi ¥10.000 lasciano ammanchi o eccedenze diversi a seconda della regola.', 'Dividere ¥10.000 per tre persone', '¥10.000 ÷ 3 = ¥3.333,33…', 'Per difetto: ¥3.333 × 3 = ¥9.999 (manca ¥1)', 'Per eccesso: ¥3.334 × 3 = ¥10.002 (¥2 in più)', 'A ¥100: ¥3.400 × 3 = ¥10.200 (¥200 in più)'],
    'kanji-shukin-tips#2': ['Un modo di raccogliere i soldi senza anticipare per tutti.', 'Annunciate prima la cifra e annotate tutto per evitare problemi dopo.', 'Un modo senza anticipare per tutti', 'Alla prenotazione, chiedere se si può pagare separatamente', 'Annunciare prima cifra e modalità di pagamento', 'Raccogliere il giorno stesso o prima', 'Annotare chi ha pagato quanto'],
    'joshi-futan#1': ['Sondaggio su come si pagano le cene aziendali: conto diviso 37%, a spese dell’azienda 27%, paga il più anziano 21%.', 'Sondaggio di Basement Ups (secondo l’articolo citato).', 'Chi paga le cene aziendali?', 'Conto diviso', 'A spese dell’azienda', 'Paga il più anziano'],
    'joshi-futan#2': ['Esempio con coefficienti: dirigenti ×1,5, giovani ×0,8, organizzatori ×0,5.', 'Dividendo per la somma dei coefficienti, gli stessi passi valgono per qualsiasi numero di persone.', 'Esempio di calcolo (¥30.000, 10 persone)', 'Somma: 2×1,5 + 6×0,8 + 2×0,5 = 8,8', 'Base: ¥30.000 ÷ 8,8 ≈ ¥3.409', 'Dirigenti (×1,5) ≈ ¥5.114 → ¥5.200', 'Giovani (×0,8) ≈ ¥2.727 → ¥2.800', 'Organizzatori (×0,5) ≈ ¥1.705 → ¥1.800', 'Totale: 10.400 + 16.800 + 3.600 = ¥30.800'],
    'sekai-warikan#1': ['Panoramica di come si paga in vari paesi.', 'Solo tendenze generali. Anche all’interno di un paese cambia con la generazione e la situazione.', 'Come si paga di solito', 'Corea: pagano il più anziano o chi ospita (anche i giovani dividono)', 'Cina: paga chi invita (chi ospita)', 'Germania: mancia facoltativa; il conto si arrotonda', 'USA: la mancia si aggiunge al prezzo del pasto'],
    'sekai-warikan#2': ['Esempio di calcolo: dividere per quattro un conto americano con la mancia.', 'La mancia del 18% è solo un esempio; le percentuali reali variano da luogo a luogo.', 'Divisione con mancia (4 persone, $100)', 'Pasto: $100', 'Mancia (es. 18%): $100 × 0,18 = $18', 'Totale: $100 + $18 = $118', 'A persona: $118 ÷ 4 = $29,50'],
    'going-dutch#1': ['Cronologia dell’espressione «Dutch».', 'La teoria delle guerre del Seicento è una storia diffusa senza prove.', 'Cronologia di «Dutch»', 'XVII sec.: dalle guerre anglo-olandesi? (nessuna prova)', '1873: primo «Dutch treat» (giornale USA)', '1914: «go Dutch» attestato', 'Oggi: anche «split the bill» è comune'],
    'warikan-rekishi#1': ['Anni dalla prima attestazione di ogni parola fino al 2026.', 'Contati dall’anno del primo uso secondo il dizionario; le parole potrebbero essere più antiche.', 'Quanto sono «vecchie» le parole (fino al 2026)', 'Warimae: 2026 − 1737 = 289 anni', 'Warimae-kanjō: 2026 − 1867 = 159 anni', 'Warikan: 2026 − 1925 = 101 anni'],
    'nomanai-hito#1': ['Esempio di calcolo: ¥1.000 di sconto a chi non beve.', 'Lo sconto viene distribuito su chi beve.', 'Esempio di calcolo (menù da ¥5.000, 12 persone)', 'Sconto: ¥1.000 × 3 = ¥3.000', 'Supplemento per chi beve: ¥3.000 ÷ 9 ≈ ¥333', 'Chi beve: 5.000 + 333 = ¥5.333 → ¥5.400', 'Chi non beve: 5.000 − 1.000 = ¥4.000', 'Totale: 5.400×9 + 4.000×3 = ¥60.600'],
    'jun-arukoru#1': ['Alcol puro calcolato con la formula.', 'Formula: ml × gradazione (%) ÷ 100 × 0,8. Controllate la gradazione sull’etichetta.', 'Applicare la formula', 'Birra 5% 500 ml: 500×5÷100×0,8 = 20 g', 'Chuhai 7% 350 ml: 350×7÷100×0,8 = 19,6 g', 'Chuhai 7% 500 ml: 500×7÷100×0,8 = 28 g', 'Sake 15% 180 ml: 180×15÷100×0,8 = 21,6 g'],
    'jun-arukoru#2': ['Preparativi perché anche chi non beve si senta a proprio agio.', 'La cosa più importante è non spingere nessuno a bere.', 'Mettere a proprio agio chi non beve', 'Scrivere nell’invito «sono disponibili bevande analcoliche»', 'Appena seduti, chiedere a ciascuno cosa desidera bere', 'Non spingere a bere né versare senza chiedere', 'Decidere prima lo sconto per chi non beve'],
    'kousei-haibun#0': ['Esempio D’Hondt: 6 seggi a 4 partiti.', 'Dividete i voti per 1, 2, 3 … e prendete i 6 risultati più grandi.', 'Esempio D’Hondt (6 seggi)', 'A 10.000: 10.000 / 5.000 / 3.333 / 2.500 → 4 seggi', 'B 4.500: 4.500 / (2.250) → 1 seggio', 'C 3.000: 3.000 / (1.500) → 1 seggio', 'D 1.000: (1.000) → 0 seggi', 'I sei più grandi: 10.000, 5.000, 4.500, 3.333, 3.000, 2.500'],
    'kousei-haibun#1': ['I passi del metodo D’Hondt.', 'Seguendo i passi, chiunque ottiene lo stesso risultato.', 'D’Hondt in quattro passi', 'Dividere il numero di ogni gruppo per 1, 2, 3 …', 'Ordinare tutti i risultati dal più grande al più piccolo', 'Prenderne dall’alto tanti quanti ne vanno distribuiti', 'Il numero ottenuto da ogni gruppo è la sua quota'],
    'kousei-haibun#2': ['Esempio di calcolo: 10 premi per 3 reparti (12, 7 e 3 persone).', 'Qui D’Hondt e il metodo del resto più alto danno entrambi 6, 3 e 1.', '10 premi (A 12, B 7, C 3 persone)', 'D’Hondt A: 12, 6, 4, 3, 2,4, 2 → 6', 'D’Hondt B: 7, 3,5, 2,33 → 3 / C: 3 → 1', 'Resto più alto: 22 ÷ 10 = 2,2 persone per premio', 'A 5,45 / B 3,18 / C 1,36 → 5, 3, 1', 'Ultimo premio ad A (frazione più grande ,45) → 6, 3, 1'],
    'kaihi-takasugi#0': ['Confronto di quante volte il prezzo base paga ogni ospite al variare dell’avanzo.', 'Esempio: ¥30.000, 10 persone (1 organizzatore). La nota compare da 1,2.', 'Quante volte il prezzo base?', 'Tutti uguali', 'Org. gratis, avanzo ¥0', 'Org. gratis, avanzo ¥3.000', 'Org. gratis, avanzo ¥6.000'],
    'kaihi-takasugi#1': ['Esempio di prezzo base e multiplo.', 'Con ¥3.000 di avanzo, gli ospiti pagano circa 1,23 volte il prezzo base.', 'Esempio di calcolo (¥30.000, 10 persone, organizzatore gratis)', 'Prezzo base: 30.000 ÷ 10 = ¥3.000', '¥3.000 di avanzo: dividere ¥33.000 per 9', '33.000 ÷ 9 = ¥3.667 → ¥3.700', 'Multiplo: 3.700 ÷ 3.000 ≈ 1,23', 'Sopra 1,2, quindi compare la nota'],
    'kaihi-takasugi#2': ['Cosa scrivere nell’invito.', 'È più facile accettare una cifra quando se ne conosce il motivo.', 'Cosa scrivere nell’invito', 'Indicare la spesa totale e il numero di persone', 'Menzionare lo sconto dell’organizzatore, se c’è', 'Indicare l’unità di arrotondamento (es. ¥100)', 'Se c’è un avanzo, dire a cosa servirà'],
  },
  articles: [
    {
      slug: 'keisha-warikan',
      title: 'Come dividere il conto a scaglioni: sconto per chi organizza e arrotondamenti, con esempi',
      description: 'Che cos’è la divisione a scaglioni («keisha warikan»), come calcolarla passo passo con numeri reali, che cosa fare del resto dell’arrotondamento e quanto è antica la parola «warikan».',
      lead: 'Nella divisione a scaglioni ognuno paga una cifra diversa. La forma più comune è fare uno sconto a chi organizza (il cosiddetto «kanji»).',
      sections: [
        { h: 'Che cos’è la divisione a scaglioni?', p: [
          'Nella divisione ordinaria tutti pagano la stessa cifra. In quella a scaglioni l’importo dipende dal ruolo o dalla posizione. Per esempio, chi organizza, ha prenotato il posto e raccoglie i soldi paga meno.',
          'Non esiste una regola fissa. «L’organizzatore paga la metà» o «il capo paga 1,5 volte» sono casi tipici, ma mettetevi d’accordo su ciò che va bene a tutti.',
        ] },
        { h: 'I passi', p: [
          '(1) Stabilite la spesa totale. (2) Stabilite lo sconto dell’organizzatore. (3) Distribuite l’ammanco creato dallo sconto agli altri partecipanti. (4) Arrotondate per eccesso a ¥100 o simili, così serve poco resto.',
          'Il passo (3) è quello in cui il calcolo a mano sbaglia più spesso, perché il risultato raramente torna esatto. Un calcolatore lo evita.',
        ] },
        { h: 'Esempio: ¥30.000, 10 persone, 2 organizzatori a metà prezzo', p: [
          'L’importo base è ¥30.000 ÷ 10 = ¥3.000. Se i 2 organizzatori pagano la metà (¥1.500), insieme contribuiscono solo con ¥3.000. I restanti ¥27.000 devono pagarli le altre 8 persone: ¥3.375 a testa.',
          'Arrotondando per eccesso a ¥100, le altre 8 persone pagano ¥3.400 a testa e gli organizzatori ¥1.700 a testa (la metà, arrotondata allo stesso modo). Il totale è ¥3.400 × 8 + ¥1.700 × 2 = ¥30.600, cioè ¥600 più della spesa.',
          'Prima di raccogliere i soldi decidete che cosa fare di questi ¥600: riportarli all’evento successivo o lasciarli a chi organizza.',
        ] },
        { h: 'Che cosa tenere presente', p: [
          'Dite a tutti dello sconto prima di raccogliere i soldi, con una breve ragione; sarà più facile accettarlo.',
          'Se la differenza è grande, qualcuno la riterrà ingiusta. Dopo lo sconto, controllate quante volte l’importo base pagano gli altri. Kanji Warikan mostra questo rapporto nel risultato.',
        ] },
        { h: 'I nostri conti: quanto pagano in più gli altri se l’organizzatore paga metà o niente?', p: [
          'Abbiamo simulato con la calcolatrice del sito una serata da ¥4.000 a testa (totale = ¥4.000 × persone) con 1 organizzatore, arrotondando per eccesso a ¥100.',
          'Con l’organizzatore a metà prezzo, gli altri hanno pagato ¥4.600 in 4 (1,15×), ¥4.400 in 6 (1,10×), ¥4.300 in 10 (1,07×) e ¥4.200 in 20 (1,05×). Con l’organizzatore gratis, ¥5.400 in 4 (1,35×), ¥4.800 in 6 (1,20×), ¥4.500 in 10 (1,13×) e ¥4.300 in 20 (1,07×).',
          'La differenza si sente davvero nei gruppi piccoli. Oltre le 10 persone, anche con l’organizzatore gratis ognuno aggiunge solo circa ¥500.'
        ] },
        { h: 'La nostra regola pratica: oltre 1,2×, cambia lo sconto', p: [
          'Nei numeri qui sopra, con l’organizzatore gratis gli altri arrivano a 1,2 volte la quota base quando il gruppo è di 6 persone o meno. A quel punto è normale che qualcuno lo trovi un po’ caro.',
          'Passa da gratis a metà prezzo, oppure dividi il ruolo di organizzatore fra 2 persone. Decidere guardando il dato «quante volte la quota base» mostrato nel risultato rende la discussione molto più semplice.'
        ] },
      ],
      tips: [
        { h: '«Warikan» è l’abbreviazione di «warimae kanjo»', p: 'I dizionari dicono che «warikan» è un’abbreviazione di «warimae kanjo». I primi esempi confermati nel Nihon Kokugo Daijiten sarebbero del 1737 per «warimae», del 1867 per «warimae kanjo» e del 1925 per «warikan». La parola è quindi più antica dell’era Showa.' },
        { h: 'Decidete a chi va il resto prima che esista', p: 'Quando l’arrotondamento per eccesso lascia qualche centinaio di yen, si comincia a chiedere «di chi sono?». Una riga nell’avviso di raccolta — «il resto va all’organizzatore» oppure «si riporta alla prossima volta» — evita le discussioni.' },
      ],
      faq: [
        { q: 'Da quante persone si può dividere a scaglioni?', a: 'Da 2 persone. Più persone ci sono, più piccola è la quota di sconto che ciascuno sostiene.' },
        { q: 'Quanto dovrebbe essere lo sconto per chi organizza?', a: 'Non c’è una regola. La metà o gratis sono esempi comuni, ma decidete insieme ai partecipanti.' },
        { q: 'Che cosa si fa con i soldi che avanzano dall’arrotondamento per eccesso?', a: 'Decidetelo prima di raccogliere. Si possono riportare all’evento successivo o lasciare a chi organizza.' },
        { q: 'Si può calcolare una divisione proporzionale con un’app o uno strumento online?', a: 'Sì. In Kanji Warikan inserisci costo, numero di persone e sconto dell’organizzatore, e ti dice quanto pagano ospiti e organizzatori, arrotondato a ¥100 o simili. Senza registrazione.' },
      ],
      sources: ['MoneyForward: origine della parola «warikan» (indica gli anni della prima comparsa dal Nihon Kokugo Daijiten; in giapponese)'],
    },
    {
      slug: 'kanji-shukin-tips',
      title: 'Cinque consigli per raccogliere i soldi più facilmente: arrotondamenti e conto diviso senza contanti',
      description: 'Cinque consigli per ridurre resti, spiccioli e anticipi di tasca propria. Con quattro modi di trattare il resto e i risultati dei sondaggi sulla divisione senza contanti.',
      lead: 'Raccogliere i soldi è la cosa che preoccupa di più chi organizza. Qualche piccola abitudine può alleggerire il peso.',
      sections: [
        { h: '1. Decidere prima la regola di arrotondamento', p: [
          'Il resto si può trattare in quattro modi: arrotondare per difetto, per eccesso, far compensare l’organizzatore o dividere a scaglioni. ¥10.000 divisi per 3 persone danno ¥3.333,33…: per difetto (¥3.333) mancano ¥1, per eccesso (¥3.334) ci sono ¥2 in più.',
          'La differenza va da pochi yen a qualche centinaio, ma se si è deciso prima chi la sostiene e che cosa fare dell’eccedenza, la raccolta fila molto più liscia.',
        ] },
        { h: '2. Arrotondare a ¥100', p: [
          'Arrotondare per eccesso a ¥100 lascia quasi nessun resto da dare, ma avanzano alcune centinaia di yen. Scrivete nell’avviso se l’eccedenza passa all’evento successivo o resta a chi organizza.',
        ] },
        { h: '3. Annunciare la cifra in anticipo', p: [
          'Se comunicate la cifra prima del giorno, ognuno può preparare i soldi. Se raccogliete senza contanti, inviate subito il conto o l’ID di pagamento.',
        ] },
        { h: '4. Ridurre gli anticipi', p: [
          'Se chi organizza paga tutto in anticipo, il peso è grande e rischia anche di non essere rimborsato. Per i gruppi numerosi, chiedete al ristorante già alla prenotazione se si può pagare separatamente.',
        ] },
        { h: '5. Lasciare calcoli e registro a uno strumento', p: [
          'Le divisioni a scaglioni e gli sconti a mano si sbagliano facilmente. Un calcolatore dà la risposta in fretta e giusta. Se salvate in «La mia pagina» chi ha pagato quanto, la volta dopo potete riguardare.',
        ] },
        { h: 'I nostri conti: quanto cresce l’avanzo con un arrotondamento più grosso?', p: [
          'Per un gruppo di 10 abbiamo calcolato tutti i costi da ¥20.000 a ¥60.000 con passi di ¥10 (senza sconto, per eccesso). L’avanzo medio è stato ¥45 con unità da ¥10, ¥495 con ¥100, ¥2.494 con ¥500 e ¥4.994 con ¥1.000.',
          'Con 20 persone, in media ¥995 con ¥100 e ¥9.994 con ¥1.000. Più o meno, l’avanzo medio è «persone × unità ÷ 2». Arrotondare a ¥1.000 semplifica il resto, ma l’avanzo può avvicinarsi a ¥10.000: decidi prima a cosa serve.'
        ] },
        { h: 'Un trucco: una quota che finisce con 500 si resta con una sola moneta', p: [
          'Se tutti pagano con banconote da ¥1.000, ¥3.300 o ¥4.300 richiedono ¥700 di resto: 3 monete (una da ¥500 e due da ¥100). ¥3.400 ne richiede 2. ¥3.500 o ¥4.500, una sola moneta da ¥500.',
          'Per 10 persone basta preparare 10 monete da ¥500. Se il budget ha un po’ di margine, arrotondare a ¥500 conviene.'
        ] },
      ],
      tips: [
        { h: 'Raccogliere senza contanti è ancora un’abitudine di minoranza', p: 'In un sondaggio di Ateam del 2022 (persone dai 15 anni in su, 645 risposte), il 25,4% aveva pagato senza contanti consegnando i soldi a chi raccoglieva — circa 1 persona su 4. Il metodo più diffuso era il bonifico individuale con PayPay.' },
        { h: 'I risultati dipendono molto da chi si interroga', p: 'In un sondaggio del 2024 tra i dipendenti di SoftBank, quasi il 70% divideva il conto con un trasferimento PayPay. Al contrario, Forbes JAPAN riportava che «oltre l’80% paga ancora in contanti». Gruppi diversi danno risultati diversi, quindi non date per scontato che il vostro sia senza contanti. Lasciate il contante come opzione quando raccogliete.' },
      ],
      faq: [
        { q: 'È meglio raccogliere prima o il giorno stesso?', a: 'Per un gruppo numeroso raccogliere prima con un bonifico può essere più facile. Per un gruppo piccolo va bene anche il giorno stesso. Scegliete in base all’atmosfera dell’evento.' },
        { q: 'Che cosa fare se qualcuno non paga?', a: 'Mantenete la calma e contattate la persona in privato. Mostrare il dettaglio della cifra aiuta.' },
        { q: 'Qual è il modo più comodo per raccogliere la quota?', a: 'Comunicare l’importo in anticipo e incassare all’ingresso, o chiedere di inviarlo prima con un’app di pagamento. In entrambi i casi arrotondare a ¥100 o simili riduce il resto.' },
      ],
      sources: ['Ateam: sondaggio sulla divisione senza contanti (giugno 2022; in giapponese)', 'SoftBank News (29 gennaio 2024; in giapponese)', 'Forbes JAPAN: «Oltre l’80% delle divisioni è ancora in contanti» (in giapponese)', 'Curythm: trattare il resto, confronto di 4 metodi (in giapponese)'],
    },
    {
      slug: 'joshi-futan',
      title: 'Far pagare di più i superiori alle cene aziendali: stabilire il rapporto con i coefficienti',
      description: 'Come usare i coefficienti per decidere quanto di più paga un superiore o un collega anziano a una cena aziendale, con esempio di calcolo e risultati di un sondaggio su come si pagano le cene aziendali.',
      lead: 'Alle cene aziendali superiori e anziani spesso pagano di più. Non esiste un rapporto fisso; ecco alcuni modi di ragionarci.',
      sections: [
        { h: 'Non c’è una regola fissa', p: [
          'Nessuna legge o regola dice quanto di più debba pagare un superiore. Decidete secondo le consuetudini dell’azienda e del reparto, la cifra e come si sentono i partecipanti.',
        ] },
        { h: 'I coefficienti rendono semplice il calcolo quando cambia il numero di persone', p: [
          '(1) Stabilite un importo base. (2) Per ogni posizione stabilite quante volte l’importo base paga. (3) Dividete la spesa per la somma dei coefficienti. Se cambia il numero di persone, ripetete questi tre passi.',
          'Esempio: ¥30.000, 10 persone. 2 dirigenti ×1,5, 6 giovani ×0,8, 2 organizzatori ×0,5. La somma dei coefficienti è 2×1,5 + 6×0,8 + 2×0,5 = 8,8. L’importo base è ¥30.000 ÷ 8,8 ≈ ¥3.409.',
          'I dirigenti pagano circa ¥5.114, i giovani circa ¥2.727 e gli organizzatori circa ¥1.705. Arrotondando per eccesso a ¥100: dirigenti ¥5.200, giovani ¥2.800, organizzatori ¥1.800. Il totale è ¥10.400 + ¥16.800 + ¥3.600 = ¥30.800, cioè ¥800 in più.',
        ] },
        { h: 'Non esagerate con i coefficienti', p: [
          'Se la differenza è grande, la cena diventa un evento a cui partecipa solo chi può permetterselo. Partire da circa ×1,2–1,5 per i dirigenti rende più facile aggiustare. È un’indicazione di massima, non una regola.',
        ] },
        { h: 'Avvisate prima', p: [
          'Spiegate in anticipo il motivo delle cifre sia ai dirigenti sia ai giovani. Scoprirlo al momento del conto rende difficile pagare volentieri.',
        ] },
        { h: 'I nostri conti: con il capo a 1,5× gli altri risparmiano solo ¥200', p: [
          'Per una cena da ¥40.000 in 10 con 1 capo, la base è ¥4.000 a testa. A 1,5× il capo paga ¥5.800 e gli altri ¥3.800; a 2×, ¥7.300 e ¥3.700; a 3×, ¥10.000 e ¥3.400.',
          'Il capo mette ¥1.800 in più, ma ciascuno degli altri risparmia solo ¥200. In 5 il risparmio è ¥300, in 20 è ¥100. In un gruppo grande il di più del capo è più un gesto che uno sconto, e questo cambia il modo di chiederglielo.'
        ] },
        { h: 'Ringrazia per quello che ha reso possibile, non per la cifra', p: [
          'Un semplice «grazie per aver pagato di più» suona un po’ formale. Qualcosa come «grazie a te i nuovi hanno pagato solo ¥3.800 e quelli del secondo anno sono venuti volentieri» arriva molto meglio.',
          'Funziona bene farlo in 2 momenti: due parole dell’organizzatore a fine cena e un messaggio il giorno dopo.'
        ] },
      ],
      tips: [
        { h: 'Il modo più comune di pagare le cene aziendali è dividere in parti uguali', p: 'In un sondaggio di Basement Ups le cene aziendali si pagavano così: conto diviso 37%, a spese dell’azienda 27%, paga il più anziano 21% (l’articolo che lo presenta non indica la data). «Il capo paga per tutti» non è lo schema principale.' },
        { h: 'Poco più della metà vorrebbe essere invitata dal superiore', p: 'In un sondaggio di Mynavi News del 2017 (303 persone), il 57,8% ha detto di volere che il proprio superiore offrisse e il 42,2% ha detto di no. Più di 4 persone su 10 non se lo aspettano. Anche se il superiore paga di più, mantenere la cifra a un livello a cui sia facile dire «grazie» riduce l’imbarazzo.' },
      ],
      faq: [
        { q: 'Quante volte di più paga di solito un superiore?', a: 'Non c’è una cifra standard. Ci sono esempi come ×1,2–1,5, ma seguite le consuetudini della vostra azienda.' },
        { q: 'Kanji Warikan supporta i coefficienti?', a: 'Kanji Warikan permette di impostare lo sconto dell’organizzatore e l’avanzo. Mostra anche quante volte l’importo base pagano gli altri.' },
        { q: 'Come chiedo al capo di pagare di più?', a: 'Di solito l’organizzatore ne parla prima: «Le andrebbe di contribuire un po’ di più questa volta?». Proporre un rapporto o una cifra lo aiuta a decidere.' },
      ],
      sources: ['Financial Field: «Il mio sottoposto è diventato il mio capo…» (sondaggio di Basement Ups; in giapponese)', 'Mynavi News: «Vorresti che il tuo superiore ti offrisse?» (2017; in giapponese)'],
    },
    {
      slug: 'sekai-warikan',
      title: 'Come si divide il conto nel mondo: Corea, Cina, Germania e Stati Uniti',
      description: 'In Corea paga il più anziano, in Cina chi ospita, in Germania la mancia è facoltativa e arrotondare è comune, negli USA la mancia si aggiunge. Differenze culturali nel pagare, con le fonti.',
      lead: 'Anche se dividere il conto è normale in Giappone, l’idea di «chi paga» varia molto nel mondo. Utile prima di un viaggio di lavoro, di uno studio all’estero o di una cena con amici stranieri.',
      sections: [
        { h: 'Corea: di solito pagano gli anziani e chi ospita, ma sta cambiando', p: [
          'La cena aziendale in Corea si chiama «hoesik». Secondo il Korea JoongAng Daily è ancora comune che la persona più anziana o chi ospita l’incontro (soprattutto negli affari) paghi per tutti.',
          'Nel frattempo i giovani dividono sempre più il conto. Il Korea Times riferisce che la Generazione Z tende a pagare solo ciò che ha ordinato, e questo può sembrare freddo alle generazioni più anziane abituate a pagare a turno.',
        ] },
        { h: 'Cina: paga chi ospita; dividere è per i rapporti stretti', p: [
          'In Cina chi invita (chi ospita) paga subito senza guardare la cifra, mostrando sincerità. Alcune spiegazioni dicono che dividere (AA) può sembrare calcolatore, a meno che non siate amici molto stretti.',
          'Tra amici è comune anche offrire a turno. In città come Pechino e Shanghai i giovani dividono, aiutati dalle funzioni di divisione delle app di pagamento. Tuttavia le differenze per città e generazione sono grandi, quindi è più sicuro non generalizzare.',
        ] },
        { h: 'Germania: la mancia è facoltativa; arrotondare è comune', p: [
          'Le informazioni turistiche ufficiali di Berlino dicono che la mancia è facoltativa — un’usanza, non un obbligo. I ristoranti di solito non aggiungono un costo del servizio al conto, quindi nei locali semplici e nei caffè è consuetudine arrotondare per eccesso alla cifra successiva.',
        ] },
        { h: 'USA: la mancia si aggiunge al prezzo del pasto', p: [
          'Nei ristoranti americani la mancia si aggiunge al prezzo del pasto. In molti posti potete scegliere la percentuale sullo schermo di pagamento. «Gratuity» o «service charge» possono essere già incluse nel conto, quindi controllate.',
          'Quando dividete, decidete prima se la mancia si ripartisce in parti uguali o in proporzione a ciò che ognuno ha mangiato.',
        ] },
        { h: 'I nostri conti: una cena da ¥48.000 per 8, pagata come in 4 paesi', p: [
          'Alla romana, in parti uguali come in Giappone, sono ¥6.000 a testa. Aggiungendo il 18% di mancia come in un ristorante americano, il totale sale a ¥56.640, cioè ¥7.080 a testa; con il 20%, ¥7.200 a testa.',
          'Se 2 persone più anziane pagano 1,5 quote, come accade spesso in Corea, pagano ¥8.000 e gli altri 6 ¥5.400. Se ognuno paga ciò che ha ordinato, come si usa in Germania, dipende dall’ordine. La stessa cena può variare di oltre ¥1.000 a testa a seconda di come si paga.'
        ] },
        { h: 'Con amici stranieri, mettersi d’accordo alla prima frase', p: [
          'Con persone di un’altra cultura del pagamento, decidere appena seduti semplifica tutto. «Shall we split it evenly?» o «Separate checks?» sono modi semplici per chiederlo.',
          'Nei paesi con la mancia, dire subito «dividiamo mancia compresa» evita di rifare i conti alla fine.'
        ] },
      ],
      tips: [
        { h: 'In Cina le app aiutano a dividere', p: 'Le app di pagamento cinesi hanno funzioni per dividere il conto. Secondo le spiegazioni, Alipay ha una funzione «AA» e WeChat una funzione di divisione nelle chat di gruppo. Le app abbassano la barriera psicologica del dividere.' },
        { h: 'Anche all’interno di un paese le generazioni sono diverse', p: 'In Corea i giovani dividono più spesso, e lo stesso nelle città cinesi. Non date per scontato che «in questo paese si faccia così»; chiedere «separato o insieme?» è la cosa più sicura.' },
      ],
      faq: [
        { q: 'Dividere il conto all’estero è maleducato?', a: 'Dipende dal paese e dalla situazione. In Cina con una persona non intima si può evitare di dividere. Nel dubbio, chiedete prima l’usanza del posto.' },
        { q: 'Come si tratta la mancia quando si divide?', a: 'Potete ripartirla in parti uguali o secondo ciò che si è mangiato. Deciderlo prima rende il pagamento più fluido.' },
        { q: 'Come si divide il conto in Corea?', a: 'L’abitudine che paghi il più anziano o chi invita resta forte, ma si dice che dividere stia prendendo piede fra i più giovani. Dipende dal rapporto: chiedere è la scelta più sicura.' },
      ],
      sources: ['Korea JoongAng Daily: «I’ll get it. My treat!»', 'Korea Times: la Gen Z divide i costi esatti', 'eChineseLearning: quando si paga «AA» (si divide il conto)', 'Berlin.de: la mancia', 'JAL Card: la mancia negli USA (in giapponese)'],
    },
    {
      slug: 'going-dutch',
      title: 'Perché dividere il conto si dice «going Dutch»? Il mito e ciò che si sa',
      description: 'L’origine di «going Dutch». La storia popolare dell’insulto nato dalle guerre anglo-olandesi ha prove? Che cosa dicono i dizionari e le fonti di etimologia, in modo semplice.',
      lead: 'In inglese dividere il conto si dice «going Dutch». Perché proprio gli olandesi?',
      sections: [
        { h: 'Significato: ognuno paga la propria parte', p: [
          '«Dutch treat» e «going Dutch» significano che ognuno paga la propria parte invece di una persona che paga per tutti. Corrisponde al giapponese «warikan».',
        ] },
        { h: 'La storia diffusa: le guerre anglo-olandesi', p: [
          'Una storia molto raccontata dice che nelle guerre del XVII secolo tra Inghilterra e Paesi Bassi gli inglesi schernivano gli olandesi come tirchi e così nacque l’espressione. Anche Atlas Obscura, una rivista web, presenta la possibilità che quella rivalità ne sia l’origine.',
        ] },
        { h: 'Il parere dei dizionari: nessuna prova trovata', p: [
          'Dictionary.com dice di non aver trovato prove a sostegno di questa storia. «Dutch treat» è attestato per la prima volta in un giornale del Missouri nel 1873, e la tesi più forte è che sia un’espressione americana dell’Ottocento. La forma verbale «go Dutch» è attestata nel 1914.',
          'Dictionary.com spiega che «Dutch» qui potrebbe non indicare gli abitanti dei Paesi Bassi, ma i «Pennsylvania Dutch» (immigrati di origine tedesca e svizzera). Un’altra fonte spiega che «Dutch» era usato nel senso di «tedesco». Quindi anche su chi indichi «Dutch» le opinioni divergono.',
        ] },
        { h: 'Una nota sull’uso', p: [
          'Parlando con stranieri potete dire «Let’s split the bill.» senza preoccuparvi dell’origine dell’espressione.',
        ] },
        { h: 'Messaggi d’esempio per raccogliere i soldi in inglese', p: [
          '«It comes to 3,800 yen each. Please pay me by Friday. Cash or PayPay is fine.» (Fa tanto a testa; pagami entro venerdì, in contanti o con PayPay.)',
          'Se gli organizzatori hanno uno sconto, aggiungi il motivo per evitare equivoci: «The organizers pay a little less, so it is 4,300 yen for everyone else.»'
        ] },
        { h: 'Come si dice in inglese una divisione proporzionale?', p: [
          'Non esiste un’unica parola per una divisione in cui ognuno paga una cifra diversa. «Split it unevenly» o «split it by ratio» rendono l’idea.',
          'Dire quante quote paga qualcuno, come «The boss pays 1.5 shares.», è concreto e facile da seguire.'
        ] },
      ],
      tips: [
        { h: 'Ci sono altre espressioni inglesi per lo stesso concetto', p: '«Split the bill» e «Let’s split it» significano semplicemente dividere il conto e sono capite da tutti. Non contengono «Dutch», quindi non dovete preoccuparvi dell’etimologia.' },
        { h: 'Attenzione alle etimologie divertenti', p: 'Le storie curiose sull’origine delle parole si diffondono facilmente e spesso diventano opinione comune senza prove. Come qui, i redattori dei dizionari a volte scrivono «nessuna prova». È più preciso dire: «si dice che esista una teoria secondo cui…».' },
      ],
      faq: [
        { q: '«Going Dutch» è un insulto?', a: 'Una delle teorie sull’origine dice che prendesse in giro gli olandesi, per questo alcune persone ci fanno attenzione. L’origine vera è sconosciuta, quindi «split the bill» è un’alternativa sicura.' },
        { q: 'Da quando si usa?', a: 'Il più antico esempio di «Dutch treat» sarebbe di un giornale americano del 1873, e «go Dutch» è attestato nel 1914.' },
        { q: 'Qual è l’espressione inglese più comune per dividere il conto?', a: '«Split the bill» è la più usata. Anche «go Dutch» si capisce, ma ad alcuni sembra un po’ antiquata.' },
      ],
      sources: ['Dictionary.com: going Dutch', 'Atlas Obscura: The Warlike Origins of «Going Dutch»', 'World Wide Words: Going Dutch'],
    },
    {
      slug: 'warikan-rekishi',
      title: 'Storia e origine di «warikan»: da «kakushutsu» a «warikan»',
      description: 'Quanto è antica la parola «warikan»? La seguiamo attraverso gli anni della prima comparsa nei dizionari: «kakushutsu» alla fine del periodo Muromachi, «warimae» nel periodo Edo e «warikan» all’inizio dell’era Showa.',
      lead: 'La parola «warikan», che usate senza pensarci, è la forma più recente di parole che risalgono al periodo Muromachi (prima del 1573).',
      sections: [
        { h: 'Fine del periodo Muromachi: «kakushutsu»', p: [
          'Alla fine del periodo Muromachi (XVI secolo), il fatto che ognuno contribuisse con un po’ di denaro o di beni si chiamava «kakushutsu». Non significava dividere in parti uguali; ognuno dava ciò che poteva.',
        ] },
        { h: '1737: «warimae»', p: [
          'Secondo il Nihon Kokugo Daijiten, il più antico esempio di «warimae», che indica una quota uguale, è del 1737 — metà del periodo Edo. «Warimae» è la quota assegnata a ciascuno quando si raccoglie o si distribuisce denaro.',
        ] },
        { h: '1867: «warimae kanjo»; 1925: «warikan»', p: [
          'Il più antico esempio di «warimae kanjo» sarebbe del 1867 (gli ultimi anni del periodo Edo). La forma abbreviata «warikan» sarebbe del 1925 (fine dell’era Taisho). La grafia «割り勘» si sarebbe diffusa all’inizio dell’era Showa.',
        ] },
        { h: 'Il «warikan» di oggi risale a circa 100 anni fa', p: [
          'La parola «warikan» si può far risalire a registrazioni di circa 100 anni. Tuttavia l’anno della prima comparsa nel dizionario è «il più antico esempio confermato», non necessariamente l’anno in cui la parola è entrata in uso. Potrebbe essere stata usata prima.',
        ] },
        { h: 'Contando gli anni: quanto ci ha messo la parola ad accorciarsi', p: [
          'Mettendo in fila le prime attestazioni dei dizionari, passano 130 anni da «warimae» (1737) a «warimae kanjo» (1867), e 58 da lì a «warikan» (1925). Nel 2026 «warikan» compie 101 anni di attestazione.',
          'Si vede una parola lunga che si accorcia con l’uso. Oggi la si scrive spesso anche in katakana.'
        ] },
        { h: 'Altre parole per warikan e quando usarle', p: [
          'Per dividere in parti uguali, «kinto-wari» o «atama-wari»; per pagare solo quello che si è preso, «jippi seisan» o «kakuji barai»; per cifre diverse secondo il ruolo, «keisha warikan». La parola giusta evita equivoci.',
          'In un messaggio per la raccolta, «warikan» da solo viene inteso quasi sempre come «in parti uguali». Se le cifre cambiano, scrivi «divisione proporzionale» fin dall’inizio.'
        ] },
      ],
      tips: [
        { h: 'La teoria che derivi da «dividere il conto» non è stata confermata', p: 'Si trova spesso la spiegazione che «warikan derivi da “dividere il conto”», ma nell’ambito da noi controllato non abbiamo trovato un’affermazione che la sostenga direttamente. I dizionari dicono che è un’abbreviazione di «warimae kanjo».' },
        { h: 'Fin dal periodo Edo c’erano più parole per la stessa idea', p: 'Lo stesso significato era espresso con «kakushutsu», «warimae» e «warimae kanjo», con lievi cambiamenti secondo l’epoca. La divisione a scaglioni di oggi si può considerare una forma nuova che aggiunge le differenze di posizione all’idea di dividere in parti uguali.' },
      ],
      faq: [
        { q: 'Dividere il conto è un’usanza solo giapponese?', a: 'No. L’inglese ha «going Dutch» e «split the bill». Chi paga, però, cambia da paese a paese.' },
        { q: 'Che cosa significa «kan» in «warikan»?', a: 'I dizionari dicono che è la forma abbreviata di «warimae kanjo», e «kan» si ritiene derivi da «kanjo» (conto).' },
        { q: 'Quali altre parole significano warikan?', a: '«Kinto-wari», «atama-wari», «kakuji barai», «jippi seisan» e «keisha warikan» sono comuni. Scegliere quella del metodo evita confusione al momento di pagare.' },
      ],
      sources: ['MoneyForward: origine della parola «warikan» (indica gli anni della prima comparsa dal Nihon Kokugo Daijiten; in giapponese)'],
    },
    {
      slug: 'nomanai-hito',
      title: 'Come dovrebbe pagare chi non beve: uguale, meno o conto separato',
      description: 'Tre modi in cui chi non beve può pagare a una serata con alcol, con pro e contro. In un sondaggio oltre il 30% era insoddisfatto di come si paga alle cene aziendali.',
      lead: 'È giusto che chi beve e chi non beve paghino lo stesso? Un tema con cui chi organizza spesso fatica.',
      sections: [
        { h: 'Tre modi', p: [
          '(1) Tutti pagano uguale. Il più semplice, ma chi non beve spesso è scontento. (2) Chi non beve paga un po’ meno. Uno sconto di ¥500–1.000 è comune. (3) Le bevande su un conto separato. È giusto perché ognuno paga ciò che ha bevuto, ma è più laborioso.',
        ] },
        { h: 'Esempio per (2)', p: [
          'Esempio: un menù con bevande a volontà da ¥5.000 per 12 persone (9 bevono, 3 no). Le 3 persone che non bevono hanno ¥1.000 di sconto. Pagano in tutto ¥3.000 in meno, e le 9 che bevono si dividono quella differenza. ¥3.000 ÷ 9 ≈ ¥333, quindi chi beve paga ¥5.333, arrotondato per eccesso ¥5.400. Chi non beve paga ¥4.000.',
          'Il totale è ¥5.400 × 9 + ¥4.000 × 3 = ¥60.600, cioè ¥600 più della spesa di ¥60.000.',
        ] },
        { h: 'Decidere prima e scriverlo nell’invito', p: [
          'Se dopo la cena qualcuno dice «chi beve dovrebbe pagare di più», nasce una lite. Se l’invito contiene una riga — «chi non beve ha ¥1.000 di sconto» — i partecipanti possono scegliere da soli.',
        ] },
        { h: 'Non spingere nessuno a bere', p: [
          'Ci sono molte ragioni per non bere: costituzione, guida, salute. Anche senza chiedere il motivo, offrire un’opzione «più economica» aiuta chi non beve a partecipare a proprio agio.',
        ] },
        { h: 'I nostri conti: chi non beve con il 30% di sconto o a metà prezzo', p: [
          'Per una cena da ¥50.000 in 10, arrotondando a ¥100: con 1 astemio al 30% di sconto, chi beve paga ¥5.200 e lui ¥3.600. Con 2, ¥5.400 e ¥3.700; con 3, ¥5.600 e ¥3.900.',
          'A metà prezzo, con 2 astemi sono ¥5.600 per chi beve e ¥2.800 per loro; con 3, ¥5.900 e ¥2.900. Se gli astemi sono 3 o più, il 30% di sconto invece della metà tiene il supplemento di chi beve a circa ¥600 a testa.'
        ] },
        { h: 'Una riga da mettere nel messaggio', p: [
          '«Chi non beve paga ¥3.600 (togliamo la parte del bere a volontà).» Scrivere insieme cifra e motivo evita che qualcuno debba tirare fuori l’argomento.',
          'Ognuno ha i suoi motivi per non bere. Scrivere solo «chi non beve» permette di scegliere senza dare spiegazioni.'
        ] },
      ],
      tips: [
        { h: 'Oltre il 30% era insoddisfatto di come si paga alle serate con alcol', p: 'In un sondaggio di pring del 2018, oltre il 30% delle persone era insoddisfatto di come si paga alle cene aziendali, e sono stati segnalati problemi come persone che se ne andavano senza pagare.' },
        { h: 'Si sente ancora lo scontento per «uguale anche per chi non beve»', p: 'Un articolo di Mynavi News del 2026 presentava anch’esso lo scontento per il fatto che chi non beve paghi quanto chi beve, e le voci di chi non riesce ad accettarlo come «prolungamento del lavoro» (dall’articolo non è stato possibile confermare una percentuale). Anche per i banchetti cinesi si fa notare che dividere in parti uguali è ingiusto a causa dell’elevato consumo di alcol e sigarette. È una preoccupazione che supera i confini.' },
      ],
      faq: [
        { q: 'Come trattare chi beve solo analcolici?', a: 'Nei menù con bevande a volontà ci sono esempi in cui chi beve solo analcolici paga un po’ meno. Chi organizza stabilisce la differenza e la scrive nell’invito.' },
        { q: 'E se chi organizza è quello che beve di più?', a: 'Considerate lo sconto dell’organizzatore separatamente dalle differenze nel bere. Scrivere entrambe le cose nell’invito le rende più facili da accettare.' },
        { q: 'Chi non beve paga uguale con il bere a volontà?', a: 'Molti locali fanno pagare il pacchetto a tutto il tavolo, quindi spesso è uguale. Se ti pesa, gli altri possono coprire un po’ a testa la parte di chi non beve.' },
      ],
      sources: ['Mynavi News (7 novembre 2026; in giapponese)', 'pring: sondaggio sul pagamento delle serate aziendali (2018; in giapponese)', 'eChineseLearning: quando si paga «AA» (si divide il conto)'],
    },
    {
      slug: 'jun-arukoru',
      title: 'Contare le bevande in «alcol puro»: 500 ml di birra sono circa 20 g, e una lattina di chuhai?',
      description: 'Un drink non è sempre un drink. Il ministero della Salute, del Lavoro e del Welfare del Giappone conta l’alcol in grammi di alcol puro. Ecco la formula e gli esempi per birra, chuhai e sake.',
      lead: 'Il governo non conta le bevande in bicchieri, ma in grammi di alcol puro. Ecco il calcolo poco noto.',
      sections: [
        { h: 'Che cos’è l’«alcol puro»?', p: [
          'La guida del ministero della Salute, del Lavoro e del Welfare sul bere con attenzione alla salute dice che è importante prestare attenzione alla quantità di alcol puro in una bevanda e fissare il proprio limite.',
          'La formula è: volume (ml) × gradazione alcolica (%) ÷ 100 × 0,8. Il valore 0,8 è la densità dell’alcol.',
        ] },
        { h: 'Facciamo i conti', p: [
          '500 ml di birra al 5% sono 500 × 5 ÷ 100 × 0,8 = 20 g. La guida riporta lo stesso valore come esempio.',
          'Con la stessa formula, una lattina da 350 ml di chuhai al 7% è circa 19,6 g, una da 500 ml al 7% è 28 g e un go (180 ml) di sake al 15% è circa 21,6 g. Sono valori calcolati con la formula; la gradazione varia a seconda del prodotto, quindi controllate l’etichetta.',
        ] },
        { h: 'La guida del ministero', p: [
          'La guida dice che una quantità media giornaliera di alcol puro di 40 g o più per gli uomini, o di 20 g o più per le donne, aumenta il rischio di malattie legate allo stile di vita.',
          'Non è una linea del tipo «fin qui è sicuro» e non indica la tolleranza personale. L’effetto varia con età, sesso e costituzione.',
        ] },
        { h: 'Che cosa deve ricordare chi organizza', p: [
          'Il piano di base nazionale del Giappone chiede di non spingere a bere chi di solito non beve.',
          'Le molestie legate all’alcol possono nascere anche senza intenzione, e costringere a bere ha causato intossicazioni acute da alcol e perfino morti. Chiedere prima delle bevande analcoliche tranquillizza chi non beve, e questo fa parte del compito di chi organizza.',
        ] },
        { h: 'Tabella veloce: quanti grammi in un bicchiere?', p: [
          'Con volumi e gradazioni ipotizzati e la formula «ml × gradazione × 0,8»: una birra alla spina media (350 ml, 5%) fa 14,0 g; un highball o un sour al limone (350 ml, 7%), 19,6 g; un go di sake (180 ml, 15%), 21,6 g; un calice di vino (120 ml, 12%), 11,5 g.',
          'Volumi e gradazioni cambiano da locale a locale, quindi sono valori indicativi. Ma già si vede 1,4 volte di differenza fra una birra e un sour.'
        ] },
        { h: 'A quale bicchiere si arriva a 20 g?', p: [
          'Prendendo 20 g come riferimento, sono circa 1,4 birre medie, più o meno 1 highball o sour, e con il sake si supera in un solo go.',
          'Tre o quattro bicchieri in un open bar di 2 ore fanno circa 40 g, qualunque cosa si beva. Aiuta se l’organizzatore rende facile ordinare analcolici.'
        ] },
      ],
      tips: [
        { h: '«Un drink» può contenere 1,4 volte di più', p: 'A parità di 500 ml, la birra al 5% è 20 g e il chuhai al 7% è 28 g. Poiché 28 ÷ 20 = 1,4, l’alcol è 1,4 volte di più. A una serata con bevande a volontà, guardare la gradazione invece del numero di bicchieri aiuta a non esagerare.' },
        { h: 'Il «0,8» ha a che fare con il peso', p: 'Il valore 0,8 nella formula è la densità dell’alcol (il suo peso rispetto all’acqua dello stesso volume). I grammi misurano il peso dell’alcol, un conteggio diverso dai millilitri che bevete.' },
      ],
      faq: [
        { q: 'Come si calcola l’alcol puro?', a: 'Volume (ml) × gradazione (%) ÷ 100 × 0,8. Per esempio, 500 ml di birra al 5% sono 20 g.' },
        { q: '40 g per gli uomini e 20 g per le donne sono quantità sicure?', a: 'No. Sono medie giornaliere al raggiungimento o superamento delle quali si dice che aumenti il rischio di malattie legate allo stile di vita. Non sono una quantità sicura né una tolleranza personale.' },
        { q: 'Che cosa fare se qualcuno a una serata non beve?', a: 'Non spingetelo a bere e preparate bevande analcoliche. L’effetto varia con la costituzione, quindi non costringete nessuno.' },
        { q: 'Quanto alcol puro c’è in un highball?', a: 'Con 350 ml e 7%, circa 19,6 g. Cambia con la dimensione del bicchiere e la gradazione: prendilo come riferimento.' },
      ],
      sources: ['Ministero della Salute, del Lavoro e del Welfare: guida al bere con attenzione alla salute (in giapponese)'],
    },
    {
      slug: 'kousei-haibun',
      title: 'Come ripartire ciò che non si divide esattamente: il metodo D’Hondt delle elezioni per i premi',
      description: 'Ripartire premi o denaro in proporzione alla dimensione dei gruppi non torna quasi mai esatto. Abbiamo provato il metodo D’Hondt e quello del resto più alto, usati per assegnare i seggi alle elezioni.',
      lead: 'Volete distribuire 10 premi della tombola a tre reparti di dimensioni diverse. Il modo in cui si assegnano i seggi alle elezioni può aiutare.',
      sections: [
        { h: 'Anche le elezioni hanno il problema del «non torna esatto»', p: [
          'Nella rappresentanza proporzionale i seggi sono assegnati in base ai voti, ma i numeri non tornano quasi mai esatti. Per questo si usa un metodo di calcolo fisso.',
          'La Camera dei rappresentanti e la Camera dei consiglieri del Giappone usano il metodo D’Hondt per i seggi proporzionali.',
        ] },
        { h: 'Come funziona D’Hondt', p: [
          'Dividete il numero di ogni gruppo per 1, 2, 3 e così via, e assegnate i seggi ai risultati (quozienti) più grandi finché non sono finiti.',
          'In un esempio elettorale, distribuire 6 seggi a quattro partiti con 10.000, 4.500, 3.000 e 1.000 voti dà 4, 1, 1 e 0 seggi.',
        ] },
        { h: 'Distribuire 10 premi', p: [
          'Supponiamo che il reparto A abbia 12 persone, B 7 e C 3 (in totale 22) e ci siano 10 premi. Con D’Hondt A ne ottiene 6, B 3 e C 1.',
          'Con il metodo del resto più alto si divide per il numero di persone per premio (22 ÷ 10 = 2,2), si distribuiscono le parti intere e si danno i rimanenti ai resti più grandi. In questo esempio dà ancora 6 per A, 3 per B e 1 per C.',
        ] },
        { h: 'Il metodo può cambiare il risultato', p: [
          'Il metodo del resto più alto è noto per un effetto strano: aumentare il totale può ridurre la quota di un gruppo (il «paradosso dell’Alabama»).',
          'Decidete e annunciate il metodo prima di distribuire, e dopo non ci saranno discussioni.',
        ] },
        { h: 'I nostri conti: 5 premi per squadre di 6, 3 e 1', p: [
          'Con il metodo D’Hondt la squadra da 6 ne prende 4, quella da 3 ne prende 1 e quella da 1 resta a 0. Con il metodo dei resti più alti viene 3, 2 e 0. A parità di persone, la quota della squadra di mezzo cambia secondo il metodo.',
          'Il D’Hondt favorisce un po’ le squadre grandi. Stabilire prima il metodo evita lamentele sul risultato.'
        ] },
        { h: 'I nostri conti: dividere ¥900 avanzati fra 3 reparti', p: [
          'Per reparti di 12, 7 e 3 persone abbiamo diviso nove monete da ¥100 in base al numero di persone. Sia D’Hondt sia resti più alti danno ¥500, ¥300 e ¥100.',
          'Dividere così, in proporzione, convince di più i reparti piccoli di un vago «l’avanzo va al dopocena della squadra grande».'
        ] },
      ],
      tips: [
        { h: 'D’Hondt prende il nome da uno studioso belga', p: 'Il metodo prende il nome dal giurista belga Victor D’Hondt. Si dice che lo propose nel 1899 e l’anno seguente fu usato nelle elezioni della camera bassa belga.' },
        { h: 'Si può usare anche per i soldi che avanzano', p: 'Quando alcuni organizzatori si dividono l’avanzo dell’arrotondamento per eccesso a ¥100, la stessa idea funziona. Trattate la quota di carico di ciascuno come «voti» e avrete un modo motivato di ripartire.' },
      ],
      faq: [
        { q: 'Che cos’è il metodo D’Hondt?', a: 'Si divide il numero di ogni gruppo per 1, 2, 3 … e si assegna ai risultati più grandi. È usato nelle elezioni proporzionali in Giappone.' },
        { q: 'In che cosa differisce dal metodo del resto più alto?', a: 'Il metodo del resto più alto divide per una quota standard, distribuisce le parti intere e dà i rimanenti ai resti più grandi. I risultati possono coincidere o no.' },
        { q: 'Cosa si fa quando il conto non si divide esattamente?', a: 'Di solito si arrotonda a ¥100 o simili e si decide a cosa serve l’avanzo. Se va diviso fra più gruppi, funzionano il D’Hondt e metodi simili.' },
      ],
      sources: ['Commissione elettorale della prefettura di Shimane: assegnazione dei seggi con il metodo D’Hondt (in giapponese)', 'Seijiyama: il metodo D’Hondt per i seggi proporzionali (in giapponese)', 'All About: come si assegnano i seggi proporzionali (in giapponese)'],
    },
    {
      slug: 'kaihi-takasugi',
      title: 'Come controllare se la vostra quota è troppo alta: multipli del prezzo base, dati dei sondaggi e cosa scrivere nell’invito',
      description: 'Un modo per controllare se una quota è troppo alta chiedendosi «quante volte il prezzo base?», con esempi di calcolo. Inoltre un sondaggio sulle cene aziendali e cosa scrivere nel vostro invito.',
      lead: 'Quando chi organizza aggiunge un avanzo o uno sconto, la cifra degli altri sale un po’. Ecco un modo per controllare con i numeri se si è esagerato.',
      sections: [
        { h: 'Valutate «troppo alta» dal rapporto con il prezzo base', p: [
          'Qui la spesa totale divisa per il numero totale di persone si chiama «prezzo base». Guardando quante volte il prezzo base paga ogni ospite, l’entità del supplemento si vede a colpo d’occhio.',
          'Kanji Warikan mostra una nota quando questo multiplo raggiunge 1,2 o più. È un’indicazione che abbiamo fissato noi, non uno standard legale o basato su sondaggi.',
        ] },
        { h: 'Esempio: ¥30.000, 10 persone, con avanzo variabile', p: [
          'Per ¥30.000 e 10 persone (1 organizzatore), il prezzo base è ¥30.000 ÷ 10 = ¥3.000. Se l’organizzatore non paga e l’avanzo è ¥0, ¥3.000 o ¥6.000, ogni ospite paga ¥3.400, ¥3.700 o ¥4.000 (arrotondato per eccesso a ¥100).',
          'I multipli sono 3.400 ÷ 3.000 ≈ 1,13, 3.700 ÷ 3.000 ≈ 1,23 e 4.000 ÷ 3.000 ≈ 1,33. Anche con avanzo zero, il fatto che l’organizzatore non paghi porta la cifra degli altri a circa 1,13 volte.',
        ] },
        { h: 'Anche i dati dei sondaggi aiutano', p: [
          'In un sondaggio di pring del 2018, la quota media «desiderata» per una cena aziendale era ¥2.636 per i dipendenti normali e ¥16.186 per i capi reparto e oltre. Il sondaggio indicava anche una grande differenza rispetto a quanto si pagava davvero.',
          'Si è anche riferito che oltre il 30% era insoddisfatto di come si paga alle cene aziendali. Tuttavia quel sondaggio ha circa otto anni e dipende dal tipo di evento. Non mostra il prezzo comune di oggi, quindi consideratelo un riferimento tra tanti.',
        ] },
        { h: 'Scrivete il dettaglio nell’invito', p: [
          'Sentendo solo la cifra, sembra cara. Aggiungere una riga sullo sconto dell’organizzatore o su cosa servirà l’avanzo rende più probabile che venga accettata.',
          'Il «messaggio ai partecipanti» di Kanji Warikan (versione giapponese) scrive automaticamente lo sconto dell’organizzatore, l’unità di arrotondamento e quanto si raccoglie in più rispetto alla spesa.',
        ] },
        { h: 'I nostri conti: il guadagno massimo senza superare 1,2×', p: [
          'Con 1 organizzatore e senza sconto abbiamo cercato il guadagno più alto che tiene gli altri entro 1,2 volte la quota base: ¥6.000 per ¥30.000 e 10 persone, ¥4.000 per ¥20.000 e 5, ¥10.000 per ¥50.000 e 10, e ¥20.000 per ¥100.000 e 20.',
          'Ogni volta era esattamente il 20% del costo. «Guadagno dell’organizzatore fino al 20% del costo» è una regola pratica utile per fissare la quota.'
        ] },
        { h: 'Come scriverlo perché nessuno dica «ci hai fatto pagare troppo»', p: [
          'Aggiungi il dettaglio fra parentesi: «Quota ¥3.300 (locale ¥30.000 + ¥3.000 per il disturbo dell’organizzatore, diviso per 10)».',
          'Dirlo subito è molto più comodo per tutti che scoprire l’avanzo dopo.'
        ] },
      ],
      tips: [
        { h: 'Lo stesso avanzo pesa di più con meno persone', p: 'Dividere ¥3.000 di avanzo tra 9 ospiti fa circa ¥333 a testa, ma tra 4 persone fa ¥750. Nelle piccole occasioni lo stesso avanzo dà un multiplo più grande; quindi guardate prima il multiplo.' },
        { h: 'Il multiplo è un segnale di «attenzione», non un divieto', p: 'Superare 1,2 volte non significa che non si possa fare. Se avete spiegato prima il motivo e tutti sono d’accordo, va bene. L’importante è spiegare prima di raccogliere.' },
      ],
      faq: [
        { q: 'Fino a che multiplo è accettabile?', a: 'Non c’è uno standard fisso. Kanji Warikan mostra una nota da 1,2, ma è solo un’indicazione. L’importante è spiegare prima il motivo.' },
        { q: 'Che cos’è il prezzo base?', a: 'La spesa totale divisa per il numero totale di persone. Kanji Warikan lo arrotonda per eccesso a un’unità come ¥100 e con quello calcola il multiplo.' },
        { q: 'Quanto avanzo è normale?', a: 'Non c’è un valore fisso. Calcolate prima con ¥0 di avanzo, poi guardate quante volte il prezzo base è il supplemento.' },
        { q: 'Quanto può prendere l’organizzatore per il disturbo?', a: 'Non c’è una regola. Nei calcoli di questo sito, per tenere gli altri entro 1,2 volte la quota base, il guadagno ha come tetto il 20% del costo.' },
      ],
      sources: ['Rapporto del sondaggio sulle serate aziendali (pring, 2018, tramite @Press; in giapponese)'],
    },
  ],
};

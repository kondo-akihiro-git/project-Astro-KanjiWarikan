/* eslint-disable no-irregular-whitespace -- フランス語の組版でnbspを使うため */
import type { LangPack } from '../types';
import { demoNums } from './util';

const n = demoNums('fr');

/** Français. Les données se limitent à ce que disent les sources citées ; les exemples utilisent le yen (¥) et arrondissent au ¥100 supérieur. */
export const PACK: LangPack = {
  ui: {
    brand: 'Kanji Warikan', crumbHome: 'Kanji Warikan', crumbCol: 'Articles', crumbLabel: 'Fil d’Ariane',
    tips: 'Bon à savoir', faq: 'Questions fréquentes', src: 'Sources', more: 'Articles liés', use: 'Ouvrir le calculateur', all: 'Tous les articles', read: 'Lire l’article',
    checked: (d) => `Vérifié le ${d}. Les chiffres et les règles peuvent changer. Pour les questions fiscales ou juridiques, consultez aussi un expert ou une source officielle. Les schémas ont été réalisés pour ce site.`,
    idxTitle: 'Guides pour les organisateurs d’événements', idxDesc: 'Guides pour les organisateurs : partage échelonné de l’addition, coefficients pour les supérieurs, façons de payer dans différents pays, origine de « going Dutch » et plus encore. Avec sources.',
    idxLead: 'Les sources sont indiquées à la fin de chaque article. Ce sont des exemples, pas des règles : décidez ensemble au sein du groupe. Les exemples utilisent le yen japonais (¥), car le site est né au Japon.',
    faqTitle: 'Questions fréquentes : partager l’addition et collecter l’argent', faqDesc: 'Réponses aux questions courantes sur le partage de l’addition, la collecte de l’argent et les arrondis, ainsi que sur l’utilisation de Kanji Warikan. Sources dans chaque article.',
    faqLead: 'Questions courantes des organisateurs sur le partage de l’addition et la collecte. Les détails sont dans chaque article.', faqTool: 'À propos de cet outil', faqBy: 'Questions de chaque article',
    related: 'Liés', footer: 'Articles et questions fréquentes',
  },
  toolFaq: [
    { q: 'Kanji Warikan est-il gratuit ?', a: 'Oui, il est gratuit.' },
    { q: 'Que peut-il calculer ?', a: 'Il calcule le partage échelonné de l’addition, où chacun paie un montant différent. Il gère une remise pour l’organisateur et l’arrondi au supérieur à l’unité de votre choix.' },
    { q: 'Puis-je utiliser le résultat tel quel ?', a: 'C’est un simple exemple de partage. Mettez-vous d’accord au sein du groupe sur la remise et sur ce que l’on fait de l’argent en trop.' },
  ],
  links: [['keisha-warikan', 'Comment partager l’addition de façon échelonnée'], ['kanji-shukin-tips', 'Cinq conseils pour mieux collecter'], ['kaihi-takasugi', 'Savoir si la participation est trop élevée'], ['sekai-warikan', 'Comment on paie dans le monde']],
  dict: {
    warnMore: 'Savoir si la participation est trop élevée',
    nav: { guide: 'Mode d’emploi', calc: 'Fonctionnement' },
    guidePage: {
      title: 'Mode d’emploi | Kanji Warikan', description: 'Guide pas à pas du calculateur pour organisateurs, expliqué sur l’écran réel.',
      h1: 'Mode d’emploi', lead: 'Le cadre rouge montre où s’applique chaque étape. Touchez n’importe quelle zone ou appuyez sur « Suivant » pour les parcourir.',
      pins: ['Saisissez le coût total. « Arrondir à » fixe l’unité à laquelle les montants sont arrondis.', 'Indiquez le nombre total de personnes (organisateurs compris) et le nombre d’organisateurs avec + et −.', 'Choisissez l’excédent que souhaitent les organisateurs : par organisateur ou pour tous les organisateurs ensemble.', 'Choisissez une remise pour l’organisateur : 30 %, moitié, gratuit ou le pourcentage de votre choix. Touchez de nouveau pour l’annuler.', 'Appuyez sur « Calculer » pour voir le résultat.', 'Vous voyez ce que paie chaque invité et chaque organisateur, le total collecté et l’excédent. Les montants élevés affichent un petit avertissement.'],
      tryIt: 'Ouvrir le calculateur', done: '✓ Ce sont toutes les étapes', nav: ['Étape ', '◀ Précédent', 'Suivant ▶'],
    },
    calcPage: {
      title: 'Fonctionnement | Kanji Warikan', description: 'Comment Kanji Warikan détermine la part de chacun, expliqué avec des schémas et un exemple.',
      h1: 'Fonctionnement', lead: 'Nous cherchons le plus petit montant par invité qui permet de réunir la somme nécessaire.',
      stepsH: 'Quatre étapes',
      steps: ['Fixer la somme nécessaire\ncoût + excédent visé', 'Augmenter le montant de l’invité\nd’une unité d’arrondi à la fois', 'Trouver le montant de l’organisateur\nmontant de l’invité × (1 − remise)\narrondi à l’inférieur', 'Retenir le premier montant\nqui réunit assez'],
      legend: { cost: 'Coût', profit: 'Excédent', guest: 'Montant de l’invité', org: 'Montant de l’organisateur' },
      exH: 'Exemple', exIntro: `Coût ${n.E}, 10 personnes (1 organisateur), organisateur gratuit, excédent ${n.P}`,
      barCaption: 'Total collecté = coût + excédent',
      exRows: [`Nécessaire : ${n.E} + ${n.P} = ${n.need}`, `9 invités × ${n.prev} = ${n.prevSum} → insuffisant`, `9 invités × ${n.g} = ${n.gSum} → suffisant !`, `L’organisateur paie ${n.f(0)}. Excédent = ${n.gSum} − ${n.E} = ${n.profit}`],
      noteH: 'Bon à savoir', notes: ['Il ne manquera jamais d’argent pour couvrir les frais.', 'Comme les montants sont arrondis à l’unité choisie, l’excédent peut être un peu plus élevé que ce que vous avez saisi.'],
    },
  },
  fig: {
    keisha: ['Diagramme en barres de 10 personnes : 2 organisateurs paient 1 700 ¥ chacun, les 8 autres paient 3 400 ¥ chacun.', '30 000 ¥ pour 10 personnes, avec 2 organisateurs à moitié prix (arrondi à 100 ¥ au supérieur).', 'Montant par personne (30 000 ¥ / 10 personnes)', 'Org.', '2 organisateurs = moitié / les 8 autres = pareil'],
    shukin: ['Partager 10 000 ¥ entre 3 personnes : arrondi à l’inférieur, 3 333 ¥ (il manque 1 ¥) ; arrondi au supérieur, 3 334 ¥ (2 ¥ de trop).', '10 000 ¥ ÷ 3 = 3 333,33… Décidez à l’avance quoi faire de la fraction.', '10 000 ¥ ÷ 3 personnes : la fraction', 'À l’inférieur', '3 333 ¥ × 3', '= 9 999 ¥ (1 ¥ de moins)', '→ l’organisateur avance 1 ¥', 'Au supérieur', '3 334 ¥ × 3', '= 10 002 ¥ (2 ¥ de trop)', '→ on garde / la prochaine fois'],
    joshi: ['Enquête sur la façon dont on paie les dîners d’entreprise : à parts égales 37 %, aux frais de l’entreprise 27 %, la personne la plus âgée paie 21 %.', 'Comment on paie un dîner d’entreprise (une enquête de Basement Ups ; l’article ne donne pas la date).', 'Comment paie-t-on un dîner d’entreprise ?', 'À parts égales', 'Aux frais de l’entreprise', 'La personne la plus âgée paie'],
    world: ['Comment quatre pays gèrent l’addition. Corée : la personne la plus haut placée paie généralement. Chine : l’hôte paie. Allemagne : le pourboire est facultatif, on arrondit souvent. États-Unis : le pourboire s’ajoute.', 'Cela varie selon le pays, la génération et la situation. Ce ne sont que des tendances.', 'Corée', 'Les aînés / les hôtes paient', 'Les jeunes partagent plus', 'Chine', 'L’hôte paie généralement', 'Partager : entre amis proches', 'Allemagne', 'Le pourboire est facultatif', 'On arrondit souvent', 'États-Unis', 'Le pourboire s’ajoute à la note', 'Vérifiez s’il est déjà inclus'],
    dutch: ['Deux théories comparées. Aucune preuve n’a été trouvée pour la théorie de l’insulte des guerres anglo-néerlandaises ; une origine dans l’argot américain du XIXᵉ siècle est jugée plus probable.', '« Dutch treat » est attesté pour la première fois en 1873 et « go Dutch » en 1914.', 'L’histoire populaire', 'Une insulte née des', 'guerres anglo-néerlandaises', '→ aucune preuve', 'L’avis le plus probable', 'Argot américain du XIXᵉ siècle', 'Première trace dans un journal de 1873', '→ le sens de « Dutch » est discuté'],
    history: ['Chronologie : « kakushutsu » à la fin de l’époque Muromachi, « warimae » en 1737, « warimae kanjo » en 1867, « warikan » en 1925.', 'Les années sont les plus anciens exemples confirmés dans un grand dictionnaire japonais, pas forcément le moment où le mot a commencé à être employé.', 'XVIᵉ s.', 'kakushutsu', '1737', 'warimae', '1867', 'warimae kanjo', '1925', 'warikan', '« Warikan » est la forme abrégée de « warimae kanjo »'],
    nomanai: ['Trois façons : tout le monde paie pareil, ceux qui ne boivent pas paient un peu moins, ou les boissons sont facturées à part.', 'Il n’y a pas une seule bonne réponse. Décidez à l’avance et indiquez-le dans l’invitation.', 'Pareil pour tous', 'Simple', 'mais peut faire grincer des dents', 'Moins cher pour qui ne boit pas', '500 à 1 000 ¥ de moins', 'Prévenez à l’avance', 'Boissons à part', 'Chacun paie ce qu’il boit', 'Plus de travail'],
    alcohol: ['Exemples d’alcool pur : 500 ml de bière à 5 % font 20 g, 350 ml de chuhai à 7 % font 19,6 g, 500 ml de chuhai à 7 % font 28 g et un go (180 ml) de saké à 15 % fait 21,6 g.', 'Formule : volume (ml) × degré d’alcool ÷ 100 × 0,8. Le degré varie selon le produit.', 'Alcool pur dans des boissons courantes', 'Bière 5 % 500 ml', 'Canette de chuhai 7 % 350 ml', 'Canette de chuhai 7 % 500 ml', 'Saké 15 % 1 go (180 ml)'],
  },
  extra: {
    'keisha-warikan#1': ['Les quatre étapes d’un partage échelonné.', 'Les étapes sont toujours les mêmes. Si le nombre de personnes change, il suffit de les refaire dans l’ordre.', 'Comment calculer', 'Fixer le coût total', 'Décider la remise de l’organisateur', 'Répartir le manque entre les autres', 'Arrondir à 100 ¥ au supérieur pour éviter la monnaie'],
    'keisha-warikan#2': ['Exemple : 30 000 ¥, 10 personnes, 2 organisateurs à moitié prix.', 'Les 8 autres paient 3 400 ¥ et les organisateurs 1 700 ¥. On collecte 600 ¥ de plus.', 'Exemple (30 000 ¥, 10 personnes)', 'Base : 30 000 ¥ ÷ 10 = 3 000 ¥', 'Organisateurs à moitié : 1 500 ¥ × 2 = 3 000 ¥', 'Reste : 30 000 ¥ − 3 000 ¥ = 27 000 ¥', '27 000 ¥ ÷ 8 = 3 375 ¥ → 3 400 ¥', 'Total : 3 400×8 + 1 700×2 = 30 600 ¥'],
    'kanji-shukin-tips#1': ['Comparaison de façons de traiter le reste en partageant 10 000 ¥ entre trois.', 'Les mêmes 10 000 ¥ laissent un écart différent selon la règle.', 'Partager 10 000 ¥ entre trois', '10 000 ¥ ÷ 3 = 3 333,33… ¥', 'À l’inférieur : 3 333 ¥ × 3 = 9 999 ¥ (1 ¥ de moins)', 'Au supérieur : 3 334 ¥ × 3 = 10 002 ¥ (2 ¥ de trop)', 'À 100 ¥ : 3 400 ¥ × 3 = 10 200 ¥ (200 ¥ de trop)'],
    'kanji-shukin-tips#2': ['Un déroulé de collecte qui évite d’avancer pour tout le monde.', 'Annoncez d’abord le montant et gardez une trace pour éviter les problèmes ensuite.', 'Un déroulé qui évite d’avancer pour tous', 'À la réservation, demandez si l’addition peut être séparée', 'Annoncez d’abord le montant et le mode de paiement', 'Collectez le jour même ou à l’avance', 'Notez qui a payé combien'],
    'joshi-futan#1': ['Enquête sur la façon dont on paie les dîners d’entreprise : à parts égales 37 %, aux frais de l’entreprise 27 %, les aînés paient 21 %.', 'Enquête de Basement Ups (selon l’article cité).', 'Qui paie les dîners d’entreprise ?', 'Addition partagée', 'Frais de l’entreprise', 'Les aînés paient'],
    'joshi-futan#2': ['Exemple avec des coefficients : supérieurs ×1,5, juniors ×0,8, organisateurs ×0,5.', 'Comme on divise par la somme des coefficients, les mêmes étapes valent pour n’importe quel nombre de personnes.', 'Exemple (30 000 ¥, 10 personnes)', 'Somme : 2×1,5 + 6×0,8 + 2×0,5 = 8,8', 'Base : 30 000 ¥ ÷ 8,8 ≈ 3 409 ¥', 'Supérieurs (×1,5) ≈ 5 114 ¥ → 5 200 ¥', 'Juniors (×0,8) ≈ 2 727 ¥ → 2 800 ¥', 'Organisateurs (×0,5) ≈ 1 705 ¥ → 1 800 ¥', 'Total : 10 400 + 16 800 + 3 600 = 30 800 ¥'],
    'sekai-warikan#1': ['Aperçu de la façon dont on paie dans différents pays.', 'Simples tendances générales. Même au sein d’un pays, cela varie selon la génération et la situation.', 'Comment on paie en général', 'Corée : les aînés ou l’hôte paient (les jeunes partagent aussi)', 'Chine : celui qui invite (l’hôte) paie', 'Allemagne : pourboire facultatif ; on arrondit la note', 'États-Unis : le pourboire s’ajoute au repas'],
    'sekai-warikan#2': ['Exemple : partager à quatre une note américaine avec pourboire.', 'Les 18 % de pourboire ne sont qu’un exemple ; les taux réels varient selon l’endroit.', 'Partager avec pourboire (4 personnes, 100 $)', 'Repas : 100 $', 'Pourboire (par ex. 18 %) : 100 $ × 0,18 = 18 $', 'Total : 100 $ + 18 $ = 118 $', 'Par personne : 118 $ ÷ 4 = 29,50 $'],
    'going-dutch#1': ['Chronologie de l’expression « Dutch ».', 'La théorie des guerres du XVIIᵉ siècle est une histoire populaire sans preuve.', 'Chronologie de « Dutch »', 'XVIIᵉ s. : des guerres anglo-néerlandaises ? (aucune preuve)', '1873 : premier « Dutch treat » (journal américain)', '1914 : « go Dutch » est attesté', 'Aujourd’hui : « split the bill » est aussi courant'],
    'warikan-rekishi#1': ['Années écoulées depuis la première trace de chaque mot jusqu’en 2026.', 'Comptées depuis l’année de premier emploi selon le dictionnaire ; les mots peuvent être plus anciens.', 'Quel « âge » ont les mots (jusqu’en 2026)', 'Warimae : 2026 − 1737 = 289 ans', 'Warimae-kanjō : 2026 − 1867 = 159 ans', 'Warikan : 2026 − 1925 = 101 ans'],
    'nomanai-hito#1': ['Exemple : 1 000 ¥ de moins pour ceux qui ne boivent pas.', 'La remise est partagée entre ceux qui boivent.', 'Exemple (formule à 5 000 ¥, 12 personnes)', 'Remise : 1 000 ¥ × 3 = 3 000 ¥', 'Supplément par buveur : 3 000 ¥ ÷ 9 ≈ 333 ¥', 'Buveurs : 5 000 + 333 = 5 333 ¥ → 5 400 ¥', 'Non-buveurs : 5 000 − 1 000 = 4 000 ¥', 'Total : 5 400×9 + 4 000×3 = 60 600 ¥'],
    'jun-arukoru#1': ['Alcool pur calculé avec la formule.', 'Formule : ml × degré (%) ÷ 100 × 0,8. Vérifiez le degré sur l’étiquette.', 'Application de la formule', 'Bière 5 % 500 ml : 500×5÷100×0,8 = 20 g', 'Chuhai 7 % 350 ml : 350×7÷100×0,8 = 19,6 g', 'Chuhai 7 % 500 ml : 500×7÷100×0,8 = 28 g', 'Saké 15 % 180 ml : 180×15÷100×0,8 = 21,6 g'],
    'jun-arukoru#2': ['Préparatifs pour que ceux qui ne boivent pas participent l’esprit tranquille.', 'Ne pousser personne à boire passe avant tout.', 'Mettre à l’aise ceux qui ne boivent pas', 'Écrivez « boissons sans alcool disponibles » dans l’invitation', 'À table, demandez d’abord les boissons de chacun', 'Ne poussez pas à boire et ne servez pas les autres d’office', 'Fixez à l’avance une remise pour ceux qui ne boivent pas'],
    'kousei-haibun#0': ['Exemple de D’Hondt : 6 sièges entre 4 partis.', 'Divisez les voix par 1, 2, 3… et prenez les 6 plus grands résultats.', 'Exemple de D’Hondt (6 sièges)', 'A 10 000 : 10 000 / 5 000 / 3 333 / 2 500 → 4 sièges', 'B 4 500 : 4 500 / (2 250) → 1 siège', 'C 3 000 : 3 000 / (1 500) → 1 siège', 'D 1 000 : (1 000) → 0 siège', 'Les six plus grands : 10 000, 5 000, 4 500, 3 333, 3 000, 2 500'],
    'kousei-haibun#1': ['Étapes de la méthode D’Hondt.', 'En suivant les étapes, n’importe qui obtient le même résultat.', 'D’Hondt en quatre étapes', 'Divisez le nombre de chaque groupe par 1, 2, 3…', 'Classez tous les résultats du plus grand au plus petit', 'Prenez en haut autant de résultats que de lots à distribuer', 'Le nombre obtenu par chaque groupe est sa part'],
    'kousei-haibun#2': ['Exemple : 10 lots pour 3 services (12, 7 et 3 personnes).', 'Ici, D’Hondt comme le plus fort reste donnent 6, 3 et 1.', '10 lots (A 12, B 7, C 3 personnes)', 'D’Hondt A : 12, 6, 4, 3, 2,4, 2 → 6', 'D’Hondt B : 7, 3,5, 2,33 → 3 / C : 3 → 1', 'Plus fort reste : 22 ÷ 10 = 2,2 personnes par lot', 'A 5,45 / B 3,18 / C 1,36 → 5, 3, 1', 'Le dernier lot à A (plus grande fraction, ,45) → 6, 3, 1'],
    'kaihi-takasugi#0': ['Comparaison du nombre de fois le prix de base que paie chaque invité selon l’excédent.', 'Exemple : 30 000 ¥, 10 personnes (1 organisateur). Un avertissement apparaît à partir de 1,2.', 'Combien de fois le prix de base ?', 'Tous pareils', 'Org. gratuit, excédent 0 ¥', 'Org. gratuit, excédent 3 000 ¥', 'Org. gratuit, excédent 6 000 ¥'],
    'kaihi-takasugi#1': ['Exemple de prix de base et de multiple.', 'Avec 3 000 ¥ d’excédent, les invités paient environ 1,23 fois le prix de base.', 'Exemple (30 000 ¥, 10 personnes, organisateur gratuit)', 'Prix de base : 30 000 ÷ 10 = 3 000 ¥', 'Excédent de 3 000 ¥ : répartir 33 000 ¥ entre 9', '33 000 ÷ 9 = 3 667 ¥ → 3 700 ¥', 'Multiple : 3 700 ÷ 3 000 ≈ 1,23', 'Au-dessus de 1,2 : un avertissement apparaît'],
    'kaihi-takasugi#2': ['Ce qu’il faut écrire dans l’invitation.', 'On accepte mieux un montant quand on en connaît la raison.', 'Que mettre dans l’invitation', 'Indiquez le coût total et le nombre de personnes', 'Mentionnez la remise de l’organisateur, le cas échéant', 'Mentionnez l’unité d’arrondi (par ex. 100 ¥)', 'S’il y a un excédent, dites à quoi il sert'],
  },
  articles: [
    {
      slug: 'keisha-warikan',
      title: 'Comment faire un partage échelonné de l’addition : remise de l’organisateur et arrondi, avec exemples',
      description: 'Qu’est-ce que le partage échelonné (« keisha warikan »), comment le calculer pas à pas avec des chiffres réels, que faire du reste de l’arrondi, et depuis quand existe le mot « warikan ».',
      lead: 'Dans un partage échelonné, chacun paie un montant différent. La forme la plus courante consiste à faire une remise à l’organisateur (le « kanji »).',
      sections: [
        { h: 'Qu’est-ce qu’un partage échelonné ?', p: [
          'Dans un partage ordinaire, tout le monde paie pareil. Dans un partage échelonné, le montant dépend du rôle ou du poste. Par exemple, l’organisateur qui a réservé le lieu et collecté l’argent paie moins.',
          'Il n’y a pas de règle fixe. « L’organisateur paie moitié » ou « le chef paie 1,5 fois » sont des cas typiques, mais mettez-vous d’accord sur quelque chose qui convienne à tous.',
        ] },
        { h: 'Les étapes', p: [
          '(1) Fixer le coût total. (2) Décider la remise de l’organisateur. (3) Répartir entre les autres participants le manque créé par cette remise. (4) Arrondir au supérieur à 100 ¥ ou à peu près, pour avoir peu de monnaie à rendre.',
          'L’étape (3) est celle où le calcul à la main se trompe, car le résultat tombe rarement juste. Un calculateur l’évite.',
        ] },
        { h: 'Exemple : 30 000 ¥, 10 personnes, 2 organisateurs à moitié prix', p: [
          'Le montant de base est de 30 000 ¥ ÷ 10 = 3 000 ¥. Si les 2 organisateurs paient la moitié (1 500 ¥), à eux deux ils n’apportent que 3 000 ¥. Les 27 000 ¥ restants doivent être payés par les 8 autres personnes : 3 375 ¥ chacune.',
          'Arrondi à 100 ¥ au supérieur, les 8 autres paient 3 400 ¥ chacune et les organisateurs 1 700 ¥ chacun (la moitié, arrondie de la même façon). Le total est de 3 400 ¥ × 8 + 1 700 ¥ × 2 = 30 600 ¥, soit 600 ¥ de plus que le coût.',
          'Décidez de ce que l’on fait de ces 600 ¥ avant de collecter : les reporter à l’événement suivant ou les laisser à l’organisateur.',
        ] },
        { h: 'Points d’attention', p: [
          'Prévenez tout le monde de la remise avant de collecter, avec une courte raison, et ce sera plus facile à accepter.',
          'Si l’écart est grand, certains trouveront cela injuste. Après la remise, vérifiez combien de fois le montant de base paient les autres. Kanji Warikan affiche ce rapport dans le résultat.',
        ] },
        { h: 'Nos calculs : combien les autres paient-ils en plus si l’organisateur paie moitié ou rien ?', p: [
          'Nous avons simulé avec la calculatrice du site une soirée à ¥4 000 par personne (total = ¥4 000 × personnes) avec 1 organisateur, arrondie au ¥100 supérieur.',
          'Organisateur à moitié prix : les autres paient ¥4 600 à 4 (1,15×), ¥4 400 à 6 (1,10×), ¥4 300 à 10 (1,07×) et ¥4 200 à 20 (1,05×). Organisateur gratuit : ¥5 400 à 4 (1,35×), ¥4 800 à 6 (1,20×), ¥4 500 à 10 (1,13×) et ¥4 300 à 20 (1,07×).',
          'C’est dans les petits groupes que l’écart se voit vraiment. Au-delà de 10 personnes, même un organisateur gratuit n’ajoute qu’environ ¥500 par tête.'
        ] },
        { h: 'Notre repère : au-delà de 1,2×, on change de remise', p: [
          'Dans ces chiffres, un organisateur gratuit fait monter les autres à 1,2 fois le montant de base dès que le groupe compte 6 personnes ou moins. À ce stade, il est normal que quelqu’un trouve ça un peu cher.',
          'Passez de gratuit à moitié prix, ou partagez le rôle d’organisateur entre 2 personnes. Décider en regardant le « nombre de fois le montant de base » affiché dans le résultat facilite beaucoup la discussion.'
        ] },
      ],
      tips: [
        { h: '« Warikan » est la forme courte de « warimae kanjo »', p: 'Les dictionnaires disent que « warikan » est une abréviation de « warimae kanjo ». On dit que les premiers exemples confirmés dans le Nihon Kokugo Daijiten datent de 1737 pour « warimae », de 1867 pour « warimae kanjo » et de 1925 pour « warikan ». Le mot est donc antérieur à l’ère Showa.' },
        { h: 'Décidez qui garde le reste avant qu’il n’apparaisse', p: 'Quand l’arrondi au supérieur laisse quelques centaines de yens, on se met à demander « à qui est-ce ? ». Une ligne dans l’avis de collecte — « le reste revient à l’organisateur » ou « il est reporté à la prochaine fois » — évite les disputes.' },
      ],
      faq: [
        { q: 'À partir de combien de personnes peut-on faire un partage échelonné ?', a: 'À partir de 2 personnes. Plus il y a de monde, plus la part de remise qui revient à chacun est petite.' },
        { q: 'Quelle doit être la remise de l’organisateur ?', a: 'Il n’y a pas de règle. La moitié ou la gratuité sont des exemples courants, mais décidez avec les participants.' },
        { q: 'Que faire de l’argent restant après l’arrondi au supérieur ?', a: 'Décidez-le avant de collecter. On peut le reporter à l’événement suivant ou le laisser à l’organisateur.' },
        { q: 'Peut-on calculer un partage modulé avec une appli ou un outil en ligne ?', a: 'Oui. Dans Kanji Warikan, vous saisissez le coût, le nombre de personnes et la remise de l’organisateur, et il calcule ce que paient invités et organisateurs, arrondi au ¥100 ou autre. Sans inscription.' },
      ],
      sources: ['MoneyForward : origine de « warikan » (présente les années de première apparition du Nihon Kokugo Daijiten ; en japonais)'],
    },
    {
      slug: 'kanji-shukin-tips',
      title: 'Cinq conseils pour collecter plus facilement en tant qu’organisateur : arrondi et paiement sans espèces',
      description: 'Cinq conseils pour réduire les fractions, la monnaie et les avances sur ses propres deniers. Avec les quatre façons de traiter les fractions et les résultats d’une enquête sur le paiement sans espèces.',
      lead: 'Collecter l’argent est ce qui inquiète le plus les organisateurs. Quelques petites habitudes peuvent alléger la charge.',
      sections: [
        { h: '1. Fixer d’abord la règle d’arrondi', p: [
          'Les fractions peuvent être traitées de quatre façons : arrondir à l’inférieur, au supérieur, laisser l’organisateur ajuster, ou faire un partage échelonné. Partager 10 000 ¥ entre 3 personnes donne 3 333,33… ¥ : à l’inférieur (3 333 ¥), il manque 1 ¥ ; au supérieur (3 334 ¥), il y a 2 ¥ de trop.',
          'L’écart va de quelques yens à quelques centaines, mais décider à l’avance qui l’absorbe et ce que l’on fait de l’excédent rend la collecte beaucoup plus fluide.',
        ] },
        { h: '2. Arrondir à 100 ¥', p: [
          'Arrondir à 100 ¥ au supérieur supprime presque la monnaie à rendre, mais laisse quelques centaines de yens en trop. Indiquez dans l’avis si cet excédent est reporté à l’événement suivant ou revient à l’organisateur.',
        ] },
        { h: '3. Annoncer le montant à l’avance', p: [
          'Si vous annoncez le montant avant le jour J, chacun peut préparer son portefeuille. Si vous collectez sans espèces, envoyez le compte ou l’identifiant de paiement avec l’avis.',
        ] },
        { h: '4. Réduire les avances', p: [
          'Si l’organisateur avance tout, la charge est lourde et il porte aussi le risque que l’argent ne rentre pas. Pour un grand groupe, demandez au restaurant au moment de la réservation si l’addition peut être séparée.',
        ] },
        { h: '5. Laisser le calcul et le suivi à un outil', p: [
          'Les partages échelonnés et les remises sont faciles à rater à la main. Un calculateur donne les réponses vite et juste. Si vous enregistrez dans Ma page qui a payé combien, vous pourrez le consulter la fois suivante.',
        ] },
        { h: 'Nos calculs : de combien le reste augmente-t-il avec un arrondi plus grossier ?', p: [
          'Pour un groupe de 10, nous avons calculé tous les coûts de ¥20 000 à ¥60 000 par pas de ¥10 (sans remise, arrondi supérieur). Le reste moyen était de ¥45 avec une unité de ¥10, ¥495 avec ¥100, ¥2 494 avec ¥500 et ¥4 994 avec ¥1 000.',
          'À 20 personnes, ¥995 en moyenne avec ¥100 et ¥9 994 avec ¥1 000. En gros, le reste moyen vaut « personnes × unité ÷ 2 ». Arrondir à ¥1 000 simplifie la monnaie, mais le reste peut approcher ¥10 000 : décidez d’avance à quoi il servira.'
        ] },
        { h: 'Une astuce : un montant qui finit par 500 se rend avec une seule pièce', p: [
          'Si chacun paie avec des billets de ¥1 000, ¥3 300 ou ¥4 300 demandent ¥700 de monnaie : 3 pièces (une de ¥500 et deux de ¥100). ¥3 400 en demande 2. ¥3 500 ou ¥4 500, une seule pièce de ¥500.',
          'Pour 10 personnes, il suffit de prévoir 10 pièces de ¥500. Si le budget a un peu de marge, arrondir à ¥500 vaut le coup.'
        ] },
      ],
      tips: [
        { h: 'Collecter sans espèces reste une habitude minoritaire', p: 'Dans une enquête d’Ateam de 2022 (personnes de 15 ans et plus, 645 réponses), 25,4 % avaient utilisé un paiement sans espèces pour remettre l’argent au responsable, soit environ 1 sur 4. La méthode la plus courante était le virement individuel par PayPay.' },
        { h: 'Les résultats changent beaucoup selon les personnes interrogées', p: 'Dans une enquête de 2024 auprès des employés de SoftBank, près de 70 % partageaient l’addition par virement PayPay. Forbes JAPAN, en revanche, a indiqué que « plus de 80 % paient encore en espèces ». Chaque groupe donne des résultats différents, on ne peut donc pas supposer que votre groupe paie sans espèces. Gardez les espèces comme option lors de la collecte.' },
      ],
      faq: [
        { q: 'Vaut-il mieux collecter avant ou le jour même ?', a: 'Pour un grand groupe, collecter à l’avance par virement peut être plus simple. Pour un petit groupe, le jour même convient. Choisissez selon l’ambiance de l’événement.' },
        { q: 'Et si quelqu’un ne paie pas ?', a: 'Restez calme et contactez la personne individuellement. Montrer le détail du montant aide.' },
        { q: 'Quelle est la façon la plus simple de récolter l’argent ?', a: 'Annoncer le montant à l’avance et encaisser à l’accueil, ou demander un envoi préalable par une appli de paiement. Dans les deux cas, arrondir au ¥100 ou autre réduit la monnaie à rendre.' },
      ],
      sources: ['Ateam : enquête sur le partage sans espèces (juin 2022 ; en japonais)', 'SoftBank News (29 janvier 2024 ; en japonais)', 'Forbes JAPAN : « Plus de 80 % des partages d’addition se font encore en espèces » (en japonais)', 'Curythm : comment traiter les fractions, comparaison de 4 méthodes (en japonais)'],
    },
    {
      slug: 'joshi-futan',
      title: 'Faire payer plus le supérieur lors des dîners d’entreprise : fixer la proportion avec des coefficients',
      description: 'Comment décider de combien un supérieur ou un collègue plus ancien paie en plus lors d’un dîner d’entreprise grâce à des coefficients, avec un exemple et des résultats d’enquêtes sur la façon dont ces dîners sont payés.',
      lead: 'Lors des dîners d’entreprise, les supérieurs et les anciens paient souvent plus. Il n’y a pas de proportion établie ; voici quelques façons d’y réfléchir.',
      sections: [
        { h: 'Il n’y a pas de règle fixe', p: [
          'Aucune loi ni règle ne dit combien un supérieur doit payer en plus. Décidez selon l’usage de l’entreprise et du service, le montant et ce que ressentent les participants.',
        ] },
        { h: 'Les coefficients simplifient le calcul quand le nombre de personnes change', p: [
          '(1) Fixez un montant de base. (2) Décidez, pour chaque poste, combien de fois le montant de base il paie. (3) Divisez le coût par la somme des coefficients. Si le nombre de personnes change, il suffit de refaire ces trois étapes.',
          'Exemple : 30 000 ¥, 10 personnes. 2 supérieurs ×1,5, 6 employés juniors ×0,8, 2 organisateurs ×0,5. Les coefficients totalisent 2×1,5 + 6×0,8 + 2×0,5 = 8,8. Le montant de base est de 30 000 ¥ ÷ 8,8 ≈ 3 409 ¥.',
          'Les supérieurs paient environ 5 114 ¥, les juniors environ 2 727 ¥ et les organisateurs environ 1 705 ¥. Arrondis à 100 ¥ au supérieur : supérieurs 5 200 ¥, juniors 2 800 ¥, organisateurs 1 800 ¥. Le total est de 10 400 ¥ + 16 800 ¥ + 3 600 ¥ = 30 800 ¥, soit 800 ¥ de plus.',
        ] },
        { h: 'N’exagérez pas les coefficients', p: [
          'Si l’écart est grand, le dîner devient réservé à ceux qui en ont les moyens. Commencer autour de ×1,2–1,5 pour les supérieurs facilite l’ajustement. C’est un repère approximatif, pas une règle.',
        ] },
        { h: 'Prévenez à l’avance', p: [
          'Expliquez à l’avance la raison des montants aux supérieurs comme aux juniors. L’apprendre seulement au moment de l’addition rend difficile de payer de bon cœur.',
        ] },
        { h: 'Nos calculs : un chef à 1,5× ne fait économiser que ¥200 aux autres', p: [
          'Pour un dîner à ¥40 000 pour 10 avec 1 chef, la base est de ¥4 000 par personne. À 1,5×, le chef paie ¥5 800 et les autres ¥3 800 ; à 2×, ¥7 300 et ¥3 700 ; à 3×, ¥10 000 et ¥3 400.',
          'Le chef paie ¥1 800 de plus, mais chacun des autres n’économise que ¥200. À 5, l’économie est de ¥300 ; à 20, de ¥100. Dans un grand groupe, le supplément du chef tient plus du geste que de la baisse de prix, et cela change la manière de le lui demander.'
        ] },
        { h: 'Remercier pour ce que ça a permis, pas pour le montant', p: [
          '« Merci d’avoir payé plus » tout court sonne un peu formel. Quelque chose comme « grâce à vous, les nouveaux n’ont payé que ¥3 800 et les deuxièmes années ont pu venir sans hésiter » passe beaucoup mieux.',
          'Le faire en 2 temps marche bien : un mot de l’organisateur à la fin du repas, puis un message le lendemain.'
        ] },
      ],
      tips: [
        { h: 'La façon la plus courante de payer les dîners d’entreprise est le partage à parts égales', p: 'Dans une enquête de Basement Ups, les façons de payer les dîners d’entreprise étaient : à parts égales 37 %, aux frais de l’entreprise 27 %, la personne la plus âgée paie 21 % (l’article qui la présente ne donne pas la date). « Le chef paie pour tout le monde » n’est pas le schéma principal.' },
        { h: 'Un peu plus de la moitié souhaitent que le supérieur invite', p: 'Dans une enquête de 2017 de Mynavi News (303 personnes), 57,8 % ont dit qu’ils aimeraient que leur supérieur les invite et 42,2 % ont dit que non. Plus de 4 personnes sur 10 ne s’y attendent pas. Même si un supérieur paie plus, garder le montant à un niveau où l’on remercie facilement gêne moins.' },
      ],
      faq: [
        { q: 'De combien un supérieur paie-t-il généralement plus ?', a: 'Il n’y a pas de chiffre standard. Il existe des exemples comme ×1,2–1,5, mais suivez les usages de votre entreprise.' },
        { q: 'Kanji Warikan gère-t-il les coefficients ?', a: 'Kanji Warikan permet de fixer la remise de l’organisateur et l’excédent. Il indique aussi combien de fois le montant de base paient les autres.' },
        { q: 'Comment demander au chef de payer plus ?', a: 'En général, l’organisateur lui en parle avant : « Seriez-vous d’accord pour participer un peu plus cette fois ? » Proposer un ratio ou un montant l’aide à décider.' },
      ],
      sources: ['Financial Field : « Mon subordonné est devenu mon chef… » (enquête de Basement Ups ; en japonais)', 'Mynavi News : « Voulez-vous que votre supérieur vous invite ? » (2017 ; en japonais)'],
    },
    {
      slug: 'sekai-warikan',
      title: 'Comment on partage l’addition dans le monde : Corée, Chine, Allemagne et États-Unis',
      description: 'En Corée, c’est le plus âgé qui paie ; en Chine, l’hôte ; en Allemagne, le pourboire est facultatif et on arrondit souvent ; aux États-Unis, le pourboire s’ajoute. Différences culturelles au moment de payer, avec sources.',
      lead: 'Même si partager l’addition est normal au Japon, les idées sur « qui paie » varient beaucoup dans le monde. C’est utile avant un voyage d’affaires, des études à l’étranger ou un repas avec des amis étrangers.',
      sections: [
        { h: 'Corée : les aînés et les hôtes paient en général, mais cela change', p: [
          'Un dîner d’entreprise en Corée s’appelle « hoesik ». Selon le Korea JoongAng Daily, il reste courant que la personne la plus haut placée ou l’hôte de la réunion (surtout en affaires) paie pour tout le monde.',
          'Pendant ce temps, les plus jeunes partagent de plus en plus l’addition. Le Korea Times rapporte que la génération Z tend à ne payer que ce que chacun a commandé, ce qui peut paraître froid aux générations plus âgées, habituées à payer à tour de rôle.',
        ] },
        { h: 'Chine : l’hôte paie ; partager est réservé aux relations proches', p: [
          'En Chine, la personne qui a invité (l’hôte) paie aussitôt sans se soucier du montant, ce qui montre sa sincérité. Certaines explications indiquent que partager (AA) peut passer pour du calcul, sauf entre amis très proches.',
          'Entre amis, il est aussi courant de s’inviter à tour de rôle. Dans des villes comme Pékin et Shanghai, les jeunes partagent bel et bien l’addition, aidés par les fonctions de partage des applications de paiement. Mais les différences selon les villes et les générations sont grandes ; il est donc plus prudent de ne pas généraliser.',
        ] },
        { h: 'Allemagne : le pourboire est facultatif ; on arrondit souvent', p: [
          'Les informations touristiques officielles de Berlin indiquent que le pourboire est volontaire : une coutume, pas une obligation. Les restaurants n’ajoutent normalement pas de frais de service à la note ; dans les restaurants et cafés ordinaires, l’habitude locale est donc d’arrondir au montant supérieur.',
        ] },
        { h: 'États-Unis : le pourboire s’ajoute au repas', p: [
          'Dans les restaurants américains, le pourboire s’ajoute au prix du repas. Beaucoup d’endroits vous laissent choisir le pourcentage du pourboire sur l’écran de paiement. La « gratuity » ou le « service charge » peuvent déjà figurer sur la note ; vérifiez donc.',
          'Pour le partage, décidez à l’avance si le pourboire est réparti à parts égales ou proportionnellement à ce que chacun a mangé.',
        ] },
        { h: 'Nos calculs : un dîner à ¥48 000 pour 8, payé à la manière de 4 pays', p: [
          'À parts égales, à la japonaise, cela fait ¥6 000 chacun. Avec 18 % de pourboire comme dans un restaurant américain, le total passe à ¥56 640, soit ¥7 080 chacun ; à 20 %, ¥7 200 chacun.',
          'Si 2 aînés paient 1,5 part, comme souvent en Corée, ils paient ¥8 000 et les 6 autres ¥5 400. Si chacun paie sa commande, comme c’est courant en Allemagne, tout dépend de ce qui a été commandé. Le même repas peut varier de plus de ¥1 000 par personne selon la façon de payer.'
        ] },
        { h: 'Avec des amis étrangers, régler la question dès la première phrase', p: [
          'Avec des gens d’une autre culture du paiement, se mettre d’accord en s’asseyant simplifie tout. « Shall we split it evenly? » ou « Separate checks? » sont des façons simples de demander.',
          'Dans les pays à pourboire, dire d’emblée « on partage pourboire compris » évite de tout recalculer à la fin.'
        ] },
      ],
      tips: [
        { h: 'En Chine, les applications aident à partager', p: 'Les applications de paiement chinoises ont des fonctions de partage. Selon les explications, Alipay a une fonction « AA » et WeChat une fonction de partage dans les discussions de groupe. Ces applications abaissent la barrière psychologique du partage.' },
        { h: 'Même dans un pays, les générations diffèrent', p: 'En Corée, les jeunes partagent davantage, et c’est aussi le cas dans les villes chinoises. Ne partez pas du principe que « dans ce pays, on fait comme ça » ; demander « additions séparées ou ensemble ? » est le plus sûr.' },
      ],
      faq: [
        { q: 'Est-il impoli de partager l’addition à l’étranger ?', a: 'Cela dépend du pays et de l’occasion. En Chine, on peut éviter de partager avec quelqu’un dont on n’est pas proche. Dans le doute, demandez d’abord quelle est leur habitude.' },
        { q: 'Comment traiter le pourboire en partageant ?', a: 'Vous pouvez le répartir à parts égales ou selon ce que chacun a mangé. En décider à l’avance facilite le paiement.' },
        { q: 'Comment partage-t-on l’addition en Corée ?', a: 'L’habitude que paie la personne la plus âgée ou celle qui invite reste forte, mais le partage se répandrait chez les plus jeunes. Cela dépend de la relation : demander est le plus sûr.' },
      ],
      sources: ['Korea JoongAng Daily : « I’ll get it. My treat! »', 'Korea Times : la génération Z partage le coût exact', 'eChineseLearning : quand partager l’addition (AA)', 'Berlin.de : le pourboire', 'JAL Card : le pourboire aux États-Unis (en japonais)'],
    },
    {
      slug: 'going-dutch',
      title: 'Pourquoi partager l’addition se dit « going Dutch » ? Le mythe et ce que l’on sait',
      description: 'L’origine de « going Dutch ». Existe-t-il des preuves de la célèbre histoire de l’insulte des guerres anglo-néerlandaises ? Ce que disent les dictionnaires et les sources d’étymologie, en termes simples.',
      lead: 'L’expression anglaise pour partager l’addition est « going Dutch ». Pourquoi les Néerlandais ?',
      sections: [
        { h: 'Sens : chacun paie sa part', p: [
          '« Dutch treat » et « going Dutch » signifient que chacun paie ce qui lui revient au lieu qu’une seule personne paie pour tous. Cela correspond au japonais « warikan ».',
        ] },
        { h: 'L’histoire populaire : les guerres anglo-néerlandaises', p: [
          'Une histoire très répandue raconte que, pendant les guerres du XVIIᵉ siècle entre l’Angleterre et les Pays-Bas, les Anglais se moquaient des Néerlandais en les traitant d’avares, et que l’expression est née ainsi. Atlas Obscura, un magazine en ligne, évoque aussi la possibilité que cette rivalité en soit l’origine.',
        ] },
        { h: 'Le point de vue des dictionnaires : aucune preuve trouvée', p: [
          'Dictionary.com dit n’avoir trouvé aucune preuve à l’appui de cette histoire. « Dutch treat » est attesté pour la première fois dans un journal du Missouri en 1873, et l’avis le plus solide est qu’il s’agit d’une expression américaine du XIXᵉ siècle. La forme verbale « go Dutch » est attestée en 1914.',
          'Dictionary.com explique que « Dutch » ne désigne peut-être pas ici les habitants des Pays-Bas, mais les « Pennsylvania Dutch » (immigrants d’origine allemande et suisse). Une autre source explique que « Dutch » était employé au sens d’allemand. Les avis divergent donc même sur ce que désigne « Dutch ».',
        ] },
        { h: 'Une remarque sur l’emploi', p: [
          'Dans une conversation avec des étrangers, dire « Let’s split the bill. » permet de ne pas se soucier de l’origine de l’expression.',
        ] },
        { h: 'Messages types pour récolter l’argent en anglais', p: [
          '« It comes to 3,800 yen each. Please pay me by Friday. Cash or PayPay is fine. » (Cela fait tant par personne ; payez-moi d’ici vendredi, en espèces ou par PayPay.)',
          'Si les organisateurs ont une remise, ajoutez la raison pour éviter tout malentendu : « The organizers pay a little less, so it is 4,300 yen for everyone else. »'
        ] },
        { h: 'Comment dit-on « partage modulé » en anglais ?', p: [
          'Il n’existe pas de mot unique pour un partage où chacun paie un montant différent. « Split it unevenly » ou « split it by ratio » font passer l’idée.',
          'Dire combien de parts paie quelqu’un, comme « The boss pays 1.5 shares. », est concret et facile à suivre.'
        ] },
      ],
      tips: [
        { h: 'Il existe d’autres expressions anglaises pour cela', p: '« Split the bill » et « Let’s split it » veulent simplement dire partager l’addition et sont comprises de tous. Elles n’emploient pas « Dutch », vous n’avez donc pas à vous soucier de l’étymologie.' },
        { h: 'Méfiez-vous des étymologies amusantes', p: 'Les histoires amusantes sur l’origine des mots se répandent facilement et deviennent souvent croyance commune sans preuve. Comme ici, les rédacteurs de dictionnaires écrivent parfois « aucune preuve ». Il est plus exact de dire « il existerait une théorie selon laquelle… ».' },
      ],
      faq: [
        { q: '« Going Dutch » est-il une insulte ?', a: 'L’une des théories sur l’origine est qu’il se moquait des Néerlandais ; certaines personnes y sont donc attentives. L’origine réelle est inconnue, et « split the bill » est donc une alternative sûre.' },
        { q: 'Depuis quand l’emploie-t-on ?', a: 'On dit que le plus ancien exemple de « Dutch treat » provient d’un journal américain de 1873, et « go Dutch » est attesté en 1914.' },
        { q: 'Quelle est l’expression anglaise la plus courante pour partager l’addition ?', a: '« Split the bill » est la plus utilisée. « Go Dutch » se comprend aussi, mais certains la trouvent un peu vieillotte.' },
      ],
      sources: ['Dictionary.com : going Dutch', 'Atlas Obscura : The Warlike Origins of « Going Dutch »', 'World Wide Words : Going Dutch'],
    },
    {
      slug: 'warikan-rekishi',
      title: 'Histoire et origine de « warikan » : de « kakushutsu » à « warikan »',
      description: 'Depuis quand existe le mot « warikan » ? Nous le suivons à travers les années de première apparition dans les dictionnaires : « kakushutsu » à la fin de l’époque Muromachi, « warimae » à l’époque Edo et « warikan » au début de l’ère Showa.',
      lead: 'Le mot « warikan », que vous employez sans y penser, est la forme la plus récente de mots remontant à l’époque Muromachi (avant 1573).',
      sections: [
        { h: 'Fin de l’époque Muromachi : « kakushutsu »', p: [
          'À la fin de l’époque Muromachi (XVIᵉ siècle), on appelait « kakushutsu » le fait que chacun apporte un peu d’argent ou de biens. Cela ne voulait pas dire partager à parts égales : chacun donnait ce qu’il pouvait.',
        ] },
        { h: '1737 : « warimae »', p: [
          'Selon le Nihon Kokugo Daijiten, le plus ancien exemple de « warimae », qui désigne une part égale, date de 1737, au milieu de l’époque Edo. « Warimae » est la part assignée à chacun quand on collecte ou répartit de l’argent.',
        ] },
        { h: '1867 : « warimae kanjo » ; 1925 : « warikan »', p: [
          'On dit que le plus ancien exemple de « warimae kanjo » date de 1867 (les dernières années de l’époque Edo). On dit que la forme abrégée « warikan » date de 1925 (la fin de l’ère Taisho). On dit que la graphie « 割り勘 » s’est répandue au début de l’ère Showa.',
        ] },
        { h: 'Le « warikan » actuel remonte à environ 100 ans', p: [
          'Le mot « warikan » peut être retracé jusqu’à des documents vieux d’environ 100 ans. Cependant, l’année de première apparition dans le dictionnaire est « le plus ancien exemple confirmé », pas forcément l’année où le mot a commencé à être employé. Il a pu être utilisé plus tôt.',
        ] },
        { h: 'En comptant les années : le temps qu’il a fallu au mot pour raccourcir', p: [
          'En alignant les premières attestations des dictionnaires, il s’écoule 130 ans entre « warimae » (1737) et « warimae kanjo » (1867), puis 58 jusqu’à « warikan » (1925). En 2026, « warikan » a 101 ans d’attestation.',
          'On voit un mot long raccourcir à force d’être utilisé. Aujourd’hui, on l’écrit aussi souvent en katakana.'
        ] },
        { h: 'Autres mots pour warikan, et quand les employer', p: [
          'Pour un partage égal, « kinto-wari » ou « atama-wari » ; pour ne payer que ce qu’on a pris, « jippi seisan » ou « kakuji barai » ; pour des montants différents selon le rôle, « keisha warikan ». Le bon mot évite les malentendus.',
          'Dans un message d’appel à payer, « warikan » tout seul est souvent compris comme « à parts égales ». Si les montants diffèrent, annoncez « partage modulé » dès le début.'
        ] },
      ],
      tips: [
        { h: 'La théorie selon laquelle il vient de « diviser l’addition » n’a pu être confirmée', p: 'On voit souvent l’explication selon laquelle « warikan vient de “partager l’addition” », mais dans ce que nous avons vérifié, nous n’avons trouvé aucune affirmation qui l’appuie directement. Les dictionnaires disent qu’il s’agit d’une abréviation de « warimae kanjo ».' },
        { h: 'Depuis l’époque Edo, plusieurs mots ont exprimé la même idée', p: 'Le même sens a été exprimé par « kakushutsu », « warimae » et « warimae kanjo », en changeant un peu selon l’époque. Le partage échelonné d’aujourd’hui peut être vu comme une forme nouvelle qui ajoute les différences de poste à l’idée du partage égal.' },
      ],
      faq: [
        { q: 'Partager l’addition est-il une coutume propre au Japon ?', a: 'Non. L’anglais a « going Dutch » et « split the bill ». Mais qui paie diffère selon les pays.' },
        { q: 'Que signifie « kan » dans « warikan » ?', a: 'Les dictionnaires disent que c’est la forme courte de « warimae kanjo », et que le « kan » est celui de « kanjo » (compte, addition).' },
        { q: 'Quels autres mots signifient warikan ?', a: '« Kinto-wari », « atama-wari », « kakuji barai », « jippi seisan » et « keisha warikan » sont courants. Choisir celui qui correspond à la méthode évite la confusion au moment de payer.' },
      ],
      sources: ['MoneyForward : origine de « warikan » (présente les années de première apparition du Nihon Kokugo Daijiten ; en japonais)'],
    },
    {
      slug: 'nomanai-hito',
      title: 'Comment doivent payer ceux qui ne boivent pas : pareil, moins, ou addition séparée',
      description: 'Trois façons de faire payer ceux qui ne boivent pas lors d’un dîner arrosé, avec le bon et le moins bon de chacune. Dans une enquête, plus de 30 % étaient mécontents du paiement lors des dîners d’entreprise.',
      lead: 'Est-il juste que ceux qui boivent et ceux qui ne boivent pas paient pareil ? C’est un sujet qui embarrasse souvent les organisateurs.',
      sections: [
        { h: 'Trois façons', p: [
          '(1) Tout le monde paie pareil. C’est le plus simple, mais ceux qui ne boivent pas sont souvent mécontents. (2) Ceux qui ne boivent pas paient un peu moins. Une remise de 500 à 1 000 ¥ est courante. (3) Les boissons sur une note séparée. C’est juste, car chacun paie ce qu’il a bu, mais cela demande plus de travail.',
        ] },
        { h: 'Exemple pour (2)', p: [
          'Exemple : une formule à boissons à volonté de 5 000 ¥ pour 12 personnes (9 boivent, 3 non). On accorde 1 000 ¥ de remise aux 3 personnes qui ne boivent pas. Elles paient 3 000 ¥ de moins au total, et les 9 qui boivent se partagent cette différence. 3 000 ¥ ÷ 9 ≈ 333 ¥, donc ceux qui boivent paient 5 333 ¥, arrondis à 5 400 ¥. Ceux qui ne boivent pas paient 4 000 ¥.',
          'Le total est de 5 400 ¥ × 9 + 4 000 ¥ × 3 = 60 600 ¥, soit 600 ¥ de plus que le coût de 60 000 ¥.',
        ] },
        { h: 'Décider à l’avance et l’écrire dans l’invitation', p: [
          'Si quelqu’un dit après le dîner « ceux qui boivent devraient payer plus », cela crée des disputes. Si l’invitation comporte une ligne — « 1 000 ¥ de remise pour ceux qui ne boivent pas » —, les participants peuvent choisir eux-mêmes.',
        ] },
        { h: 'Ne poussez pas à boire', p: [
          'On ne boit pas pour de nombreuses raisons : constitution, conduite, santé. Même sans demander la raison, proposer une option « moins chère » permet à ceux qui ne boivent pas de participer à l’aise.',
        ] },
        { h: 'Nos calculs : ceux qui ne boivent pas à −30 % ou à moitié prix', p: [
          'Pour un dîner à ¥50 000 pour 10, arrondi au ¥100 : avec 1 non-buveur à 30 % de remise, les buveurs paient ¥5 200 et lui ¥3 600. À 2, ¥5 400 et ¥3 700 ; à 3, ¥5 600 et ¥3 900.',
          'À moitié prix, 2 non-buveurs donnent ¥5 600 pour les buveurs et ¥2 800 pour eux ; 3 donnent ¥5 900 et ¥2 900. S’il y a 3 non-buveurs ou plus, une remise de 30 % plutôt que la moitié limite le supplément des buveurs à environ ¥600 chacun.'
        ] },
        { h: 'Une ligne à mettre dans le message', p: [
          '« Ceux qui ne boivent pas paient ¥3 600 (la part des boissons à volonté est déduite). » Donner le montant et la raison ensemble évite à quiconque d’aborder le sujet.',
          'Chacun a ses raisons de ne pas boire. Écrire simplement « ceux qui ne boivent pas » permet de choisir sans se justifier.'
        ] },
      ],
      tips: [
        { h: 'Plus de 30 % étaient mécontents du paiement lors des dîners arrosés', p: 'Dans une enquête de pring de 2018, plus de 30 % des personnes étaient mécontentes du paiement lors des dîners d’entreprise, et des problèmes comme des gens partant sans payer ont été signalés.' },
        { h: 'On entend encore du mécontentement à propos de « pareil pour ceux qui ne boivent pas »', p: 'Un article de Mynavi News de 2026 a aussi présenté le mécontentement de voir ceux qui ne boivent pas payer autant que ceux qui boivent, et des voix qui ne peuvent l’accepter comme « un prolongement du travail » (aucun pourcentage n’a pu être confirmé dans l’article). À propos des banquets chinois, on souligne aussi que partager à parts égales est injuste en raison de la forte consommation d’alcool et de cigarettes. C’est une préoccupation qui traverse les frontières.' },
      ],
      faq: [
        { q: 'Comment traiter ceux qui ne prennent que des boissons sans alcool ?', a: 'Dans une formule à boissons à volonté, il existe des exemples où l’on rend un peu moins cher ceux qui ne prennent que des boissons sans alcool. L’organisateur décide de la différence et l’écrit dans l’invitation.' },
        { q: 'Et si l’organisateur est celui qui boit le plus ?', a: 'Pensez à la remise de l’organisateur séparément des différences de consommation. Écrire les deux dans l’invitation facilite l’acceptation.' },
        { q: 'Les non-buveurs paient-ils autant avec une formule boissons à volonté ?', a: 'Beaucoup de restaurants facturent la formule à tout le groupe, donc c’est souvent pareil. Si cela vous gêne, les autres peuvent prendre chacun un peu de la part des non-buveurs.' },
      ],
      sources: ['Mynavi News (7 novembre 2026 ; en japonais)', 'pring : enquête sur le paiement lors des dîners d’entreprise (2018 ; en japonais)', 'eChineseLearning : quand partager l’addition (AA)'],
    },
    {
      slug: 'jun-arukoru',
      title: 'Comptez les verres en « alcool pur » : 500 ml de bière font environ 20 g, et une canette de chuhai ?',
      description: 'Un verre n’est pas toujours un verre. Le ministère japonais de la Santé, du Travail et des Affaires sociales compte l’alcool en grammes d’alcool pur. Voyez la formule et des exemples avec la bière, le chuhai et le saké.',
      lead: 'Le gouvernement ne compte pas les boissons en verres, mais en grammes d’alcool pur. Voici le calcul, peu connu.',
      sections: [
        { h: 'Qu’est-ce que l’« alcool pur » ?', p: [
          'Le guide du ministère de la Santé, du Travail et des Affaires sociales sur la consommation d’alcool dans le respect de la santé dit qu’il est important de regarder la quantité d’alcool pur d’une boisson et de fixer sa propre limite.',
          'La formule est : volume (ml) × degré d’alcool (%) ÷ 100 × 0,8. Le 0,8 est la masse volumique de l’alcool.',
        ] },
        { h: 'Calculons', p: [
          '500 ml de bière à 5 % font 500 × 5 ÷ 100 × 0,8 = 20 g. Le guide donne la même valeur en exemple.',
          'Avec la même formule, une canette de 350 ml de chuhai à 7 % fait environ 19,6 g, une canette de 500 ml à 7 % fait 28 g et un go (180 ml) de saké à 15 % fait environ 21,6 g. Ce sont des valeurs calculées avec la formule ; le degré varie selon le produit, vérifiez donc l’étiquette.',
        ] },
        { h: 'Le guide du ministère', p: [
          'Le guide dit qu’une consommation quotidienne moyenne de 40 g ou plus d’alcool pur pour les hommes, ou de 20 g ou plus pour les femmes, augmente le risque de maladies liées au mode de vie.',
          'Ce n’est pas une ligne « jusqu’ici, c’est sans danger » et cela n’indique la tolérance personnelle de personne. Les effets varient selon l’âge, le sexe et la constitution.',
        ] },
        { h: 'Ce que l’organisateur doit garder à l’esprit', p: [
          'Le plan de base national du Japon demande de ne pas inciter à boire ceux qui ne boivent pas d’ordinaire.',
          'Le harcèlement lié à l’alcool peut survenir même sans intention, et forcer à boire a causé des intoxications éthyliques aiguës et même des décès. Demander d’abord les boissons sans alcool met à l’aise ceux qui ne boivent pas, et cela fait partie du rôle de l’organisateur.',
        ] },
        { h: 'Tableau rapide : combien de grammes dans un verre ?', p: [
          'Avec des volumes et degrés supposés et la formule « ml × degré × 0,8 » : une bière pression moyenne (350 ml, 5 %) fait 14,0 g ; un highball ou un sour au citron (350 ml, 7 %), 19,6 g ; un go de saké (180 ml, 15 %), 21,6 g ; un verre de vin (120 ml, 12 %), 11,5 g.',
          'Volumes et degrés varient selon les bars : ce sont des ordres de grandeur. Mais on voit déjà 1,4 fois d’écart entre une bière et un sour.'
        ] },
        { h: 'À quel verre atteint-on 20 g ?', p: [
          'Avec 20 g comme repère, c’est environ 1,4 bière moyenne, à peu près 1 highball ou sour, et le saké le dépasse en un seul go.',
          'Trois ou quatre verres pendant une formule à volonté de 2 heures font environ 40 g, quelle que soit la boisson. Ça aide si l’organisateur rend les boissons sans alcool faciles à commander.'
        ] },
      ],
      tips: [
        { h: '« Un verre » peut contenir 1,4 fois plus', p: 'À volume égal de 500 ml, la bière à 5 % fait 20 g et le chuhai à 7 % fait 28 g. Comme 28 ÷ 20 = 1,4, c’est 1,4 fois plus d’alcool. Lors d’un dîner à boissons à volonté, regarder le degré plutôt que le nombre de verres aide à ne pas exagérer.' },
        { h: 'Le « 0,8 » concerne le poids', p: 'Le 0,8 de la formule est la masse volumique de l’alcool (son poids comparé à celui du même volume d’eau). Les grammes mesurent le poids de l’alcool, un décompte différent des millilitres que vous buvez.' },
      ],
      faq: [
        { q: 'Comment calcule-t-on l’alcool pur ?', a: 'Volume (ml) × degré (%) ÷ 100 × 0,8. Par exemple, 500 ml de bière à 5 % font 20 g.' },
        { q: '40 g pour les hommes et 20 g pour les femmes sont-ils des quantités sans danger ?', a: 'Non. Ce sont les moyennes quotidiennes à partir desquelles le risque de maladies liées au mode de vie augmenterait. Ce n’est ni une quantité sans danger ni une tolérance personnelle.' },
        { q: 'Que faire quand quelqu’un ne boit pas à la soirée ?', a: 'Ne l’incitez pas à boire et assurez-vous qu’il y ait des boissons sans alcool. Les effets varient selon la constitution ; ne forcez donc jamais personne.' },
        { q: 'Combien d’alcool pur dans un highball ?', a: 'À 350 ml et 7 %, environ 19,6 g. Cela varie avec la taille du verre et le degré : prenez-le comme repère.' },
      ],
      sources: ['Ministère de la Santé, du Travail et des Affaires sociales : guide pour boire dans le respect de la santé (en japonais)'],
    },
    {
      slug: 'kousei-haibun',
      title: 'Comment répartir ce qui ne se divise pas exactement : la méthode D’Hondt des élections appliquée à des lots',
      description: 'Répartir des lots ou de l’argent proportionnellement à la taille des groupes tombe rarement juste. Nous avons essayé les méthodes D’Hondt et du plus fort reste, utilisées pour répartir les sièges lors des élections.',
      lead: 'Vous voulez donner 10 lots d’un loto à trois services de tailles différentes. La façon dont on répartit les sièges dans une élection peut aider.',
      sections: [
        { h: 'Les élections ont aussi le problème du « ça ne tombe pas juste »', p: [
          'Dans la représentation proportionnelle, les sièges sont attribués selon les voix, mais les chiffres ne tombent presque jamais justes. On utilise donc une méthode de calcul fixe.',
          'La Chambre des représentants et la Chambre des conseillers du Japon utilisent la méthode D’Hondt pour les sièges proportionnels.',
        ] },
        { h: 'Comment fonctionne D’Hondt', p: [
          'Divisez le nombre de chaque groupe par 1, 2, 3 et ainsi de suite, puis attribuez les sièges aux plus grands résultats (quotients) jusqu’à épuisement.',
          'Dans un exemple d’élection, répartir 6 sièges entre quatre partis ayant 10 000, 4 500, 3 000 et 1 000 voix donne 4, 1, 1 et 0 siège.',
        ] },
        { h: 'Répartir 10 lots', p: [
          'Disons que le service A compte 12 personnes, le B 7 et le C 3 (22 au total), et qu’il y a 10 lots. Avec D’Hondt, A en reçoit 6, B en reçoit 3 et C en reçoit 1.',
          'Avec la méthode du plus fort reste, on divise par le nombre de personnes par lot (22 ÷ 10 = 2,2), on distribue les parties entières, puis on donne le reste aux plus forts restes. Dans cet exemple, cela donne aussi 6 à A, 3 à B et 1 à C.',
        ] },
        { h: 'La méthode peut changer le résultat', p: [
          'La méthode du plus fort reste est connue pour un effet étrange : augmenter le total peut faire baisser la part d’un groupe (le « paradoxe de l’Alabama »).',
          'Décidez et annoncez la méthode avant de distribuer, et il n’y aura pas de dispute ensuite.',
        ] },
        { h: 'Nos calculs : 5 lots pour des équipes de 6, 3 et 1', p: [
          'Avec la méthode d’Hondt, l’équipe de 6 en reçoit 4, celle de 3 en reçoit 1 et celle de 1 en reçoit 0. Avec la méthode du plus fort reste, c’est 3, 2 et 0. Pour les mêmes effectifs, la part de l’équipe du milieu change selon la méthode.',
          'La méthode d’Hondt avantage un peu les grandes équipes. Fixer la méthode à l’avance évite les réclamations sur le résultat.'
        ] },
        { h: 'Nos calculs : partager un reste de ¥900 entre 3 services', p: [
          'Pour des services de 12, 7 et 3 personnes, nous avons réparti neuf pièces de ¥100 selon l’effectif. D’Hondt comme plus fort reste donnent ¥500, ¥300 et ¥100.',
          'Partager ainsi au prorata convainc davantage les petits services qu’un vague « le reste ira au deuxième verre de la grande équipe ».'
        ] },
      ],
      tips: [
        { h: 'D’Hondt porte le nom d’un érudit belge', p: 'La méthode porte le nom du juriste belge Victor D’Hondt. On dit qu’il l’a proposée en 1899 et qu’elle a été utilisée l’année suivante aux élections à la chambre basse belge.' },
        { h: 'On peut aussi l’utiliser pour l’argent en trop', p: 'Quand quelques organisateurs se partagent l’excédent de l’arrondi à 100 ¥ au supérieur, la même idée fonctionne. Traitez la part de charge de chacun comme des « voix » et vous avez une façon fondée de répartir.' },
      ],
      faq: [
        { q: 'Qu’est-ce que la méthode D’Hondt ?', a: 'On divise le nombre de chaque groupe par 1, 2, 3… et on attribue aux plus grands résultats. Elle est utilisée dans les élections à la représentation proportionnelle au Japon.' },
        { q: 'En quoi diffère-t-elle de la méthode du plus fort reste ?', a: 'Celle du plus fort reste divise par un quotient standard, distribue les parties entières, puis donne le reste aux plus forts restes. Les résultats peuvent concorder ou non.' },
        { q: 'Que faire quand le partage ne tombe pas juste ?', a: 'En général, on arrondit au ¥100 ou autre et on décide à quoi sert le reste. S’il faut le répartir entre plusieurs groupes, la méthode d’Hondt et ses cousines fonctionnent.' },
      ],
      sources: ['Commission électorale de la préfecture de Shimane : répartition des sièges par la méthode D’Hondt (en japonais)', 'Seijiyama : la méthode D’Hondt pour les sièges proportionnels (en japonais)', 'All About : comment les sièges proportionnels sont répartis (en japonais)'],
    },
    {
      slug: 'kaihi-takasugi',
      title: 'Comment savoir si votre participation est trop élevée : multiples du prix de base, chiffres d’enquêtes et quoi écrire dans l’invitation',
      description: 'Une façon de vérifier si une participation est trop élevée en se demandant « combien de fois le prix de base ? », avec des exemples. Aussi une enquête sur les dîners d’entreprise et ce qu’il faut mettre dans l’invitation.',
      lead: 'Quand l’organisateur ajoute un excédent ou une remise, ce que paient les autres augmente un peu. Voici une façon de vérifier avec des chiffres si l’on est allé trop loin.',
      sections: [
        { h: 'Jugez le « trop élevé » par le rapport au prix de base', p: [
          'On appelle ici « prix de base » le coût total divisé par le nombre total de personnes. Regarder combien de fois le prix de base paie chaque invité montre d’un coup d’œil l’ampleur de la majoration.',
          'Kanji Warikan affiche un avertissement quand ce multiple atteint 1,2 ou plus. C’est un repère que nous avons fixé nous-mêmes, pas une norme légale ni d’enquête.',
        ] },
        { h: 'Exemple : 30 000 ¥, 10 personnes, en faisant varier l’excédent', p: [
          'Pour 30 000 ¥ et 10 personnes (1 organisateur), le prix de base est de 30 000 ¥ ÷ 10 = 3 000 ¥. Si l’organisateur ne paie rien et que l’excédent est de 0 ¥, 3 000 ¥ ou 6 000 ¥, chaque invité paie 3 400 ¥, 3 700 ¥ ou 4 000 ¥ (arrondi à 100 ¥ au supérieur).',
          'Les multiples sont 3 400 ÷ 3 000 ≈ 1,13, 3 700 ÷ 3 000 ≈ 1,23 et 4 000 ÷ 3 000 ≈ 1,33. Même avec un excédent nul, faire que l’organisateur ne paie rien porte le montant des autres à environ 1,13 fois.',
        ] },
        { h: 'Les chiffres d’enquêtes aident aussi', p: [
          'Dans une enquête de pring de 2018, la participation « souhaitable » moyenne pour un dîner d’entreprise était de 2 636 ¥ pour les employés ordinaires et de 16 186 ¥ pour les chefs de service et au-dessus. L’enquête soulignait aussi un grand écart avec ce que les gens payaient réellement.',
          'Il a aussi été indiqué que plus de 30 % étaient mécontents du paiement lors des dîners d’entreprise. Cependant, l’enquête date d’environ huit ans et varie selon le type de dîner. Ce n’est pas le tarif actuel ; prenez-la comme une référence parmi d’autres.',
        ] },
        { h: 'Écrivez le détail dans l’invitation', p: [
          'Si l’on n’entend que le montant, cela paraît cher. Ajouter une ligne sur la remise de l’organisateur ou sur l’usage de l’excédent le fait mieux accepter.',
          'Le « message pour les participants » de Kanji Warikan (version japonaise) indique automatiquement la remise de l’organisateur, l’unité d’arrondi et la somme collectée en plus du coût.',
        ] },
        { h: 'Nos calculs : le bénéfice maximal sans dépasser 1,2×', p: [
          'Avec 1 organisateur et sans remise, nous avons cherché le plus grand bénéfice qui garde les autres à 1,2 fois le montant de base ou moins : ¥6 000 pour ¥30 000 et 10 personnes, ¥4 000 pour ¥20 000 et 5, ¥10 000 pour ¥50 000 et 10, et ¥20 000 pour ¥100 000 et 20.',
          'À chaque fois, c’était exactement 20 % du coût. « Bénéfice de l’organisateur jusqu’à 20 % du coût » est un repère pratique pour fixer la participation.'
        ] },
        { h: 'La formulation qui évite « tu nous as fait payer trop »', p: [
          'Ajoutez le détail entre parenthèses : « Participation ¥3 300 (restaurant ¥30 000 + ¥3 000 pour la peine de l’organisateur, divisés par 10). »',
          'Le dire d’emblée est bien plus confortable pour tout le monde qu’un reste découvert après coup.'
        ] },
      ],
      tips: [
        { h: 'Le même excédent pèse plus avec moins de monde', p: 'Répartir un excédent de 3 000 ¥ entre 9 invités fait environ 333 ¥ chacun, mais entre 4 cela fait 750 ¥. Dans les petites fêtes, le même excédent donne un multiple plus grand ; regardez donc d’abord le multiple.' },
        { h: 'Le multiple est un signal d’« attention », pas une interdiction', p: 'Dépasser 1,2 fois ne veut pas dire qu’on ne peut pas le faire. Si vous avez expliqué la raison à l’avance et que tout le monde est d’accord, c’est bon. L’essentiel est d’expliquer avant de collecter.' },
      ],
      faq: [
        { q: 'Jusqu’à quel multiple est-ce acceptable ?', a: 'Il n’y a pas de norme fixe. Kanji Warikan affiche un avertissement à partir de 1,2, mais ce n’est qu’un repère. L’essentiel est d’expliquer la raison à l’avance.' },
        { q: 'Qu’est-ce que le prix de base ?', a: 'Le coût total divisé par le nombre total de personnes. Kanji Warikan l’arrondit au supérieur à une unité comme 100 ¥ et s’en sert pour calculer le multiple.' },
        { q: 'Quel excédent est normal ?', a: 'Il n’y a pas de chiffre établi. Calculez d’abord avec un excédent de 0 ¥, puis regardez combien de fois le prix de base représente la majoration.' },
        { q: 'Combien l’organisateur peut-il prendre pour sa peine ?', a: 'Il n’y a pas de règle. Dans les calculs de ce site, pour garder les autres à 1,2 fois le montant de base au plus, le bénéfice plafonne à 20 % du coût.' },
      ],
      sources: ['Rapport d’enquête sur les dîners d’entreprise (pring, 2018, via @Press ; en japonais)'],
    },
  ],
};

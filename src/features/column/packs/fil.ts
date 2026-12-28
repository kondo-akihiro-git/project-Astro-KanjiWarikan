import type { LangPack } from '../types';
import { demoNums } from './util';

const n = demoNums('fil');

/** Filipino. Limitado ang nilalaman sa sinasabi ng mga binanggit na pinagmulan; ang mga halimbawa ay kinukuwenta sa yen (¥) at itinataas sa ¥100. */
export const PACK: LangPack = {
  ui: {
    brand: 'Kanji Warikan', crumbHome: 'Kanji Warikan', crumbCol: 'Mga artikulo', crumbLabel: 'Daan ng pahina',
    tips: 'Dapat malaman', faq: 'Mga madalas itanong', src: 'Mga pinagmulan', more: 'Mga kaugnay na artikulo', use: 'Buksan ang calculator', all: 'Lahat ng artikulo', read: 'Basahin ang artikulo',
    checked: (d) => `Sinuri noong ${d}. Maaaring magbago ang mga numero at patakaran. Para sa usapin ng buwis o batas, kumonsulta rin sa eksperto o opisyal na pinagmulan. Ang mga diagram ay ginawa para sa pahinang ito.`,
    idxTitle: 'Mga gabay para sa mga tagapag-ayos ng salu-salo', idxDesc: 'Mga gabay para sa mga tagapag-ayos: hatian ng bayad na may antas, mga multiplier para sa nakatataas, kung paano nagbabayad sa iba’t ibang bansa, pinagmulan ng «going Dutch» at iba pa. May kasamang mga pinagmulan.',
    idxLead: 'Nasa dulo ng bawat artikulo ang mga pinagmulan. Mga halimbawa ang mga ito, hindi mga patakaran: magpasya kayo ng inyong grupo. Kinukuwenta ang mga halimbawa sa yen ng Japan (¥) dahil sa Japan nagsimula ang site na ito.',
    faqTitle: 'Mga madalas itanong: paghahati ng bayarin at pangongolekta ng pera', faqDesc: 'Mga sagot sa karaniwang tanong tungkol sa paghahati ng bayarin, pangongolekta ng pera at pag-round, at kung paano gamitin ang Kanji Warikan. May mga pinagmulan ang bawat artikulo.',
    faqLead: 'Mga madalas itanong ng mga tagapag-ayos tungkol sa paghahati ng bayarin at pangongolekta ng pera. Nasa bawat artikulo ang mga detalye.', faqTool: 'Tungkol sa tool na ito', faqBy: 'Mga tanong mula sa bawat artikulo',
    related: 'Kaugnay', footer: 'Mga artikulo at madalas itanong',
  },
  toolFaq: [
    { q: 'Libre ba ang Kanji Warikan?', a: 'Oo, libre ito.' },
    { q: 'Ano ang kaya nitong kuwentahin?', a: 'Kinukuwenta nito ang hatian ng bayad na may antas, kung saan magkakaiba ang binabayaran ng bawat tao. Sinusuportahan nito ang diskwento para sa tagapag-ayos at ang pagtataas sa yunit na pipiliin mo.' },
    { q: 'Puwede bang gamitin ang resulta nang walang pagbabago?', a: 'Isa lamang itong halimbawa ng paghahati. Magkasundo kayo ng grupo tungkol sa diskwento at sa gagawin sa sobrang pera.' },
  ],
  links: [['keisha-warikan', 'Paano maghati ng bayarin nang may antas'], ['kanji-shukin-tips', 'Limang tip sa pangongolekta ng pera'], ['kaihi-takasugi', 'Paano suriin kung masyadong mataas ang singil'], ['sekai-warikan', 'Paano nagbabayad sa buong mundo']],
  dict: {
    warnMore: 'Paano suriin kung masyadong mataas ang singil',
    nav: { guide: 'Paano gamitin', calc: 'Paano kinukuwenta' },
    guidePage: {
      title: 'Paano gamitin | Kanji Warikan', description: 'Gabay na hakbang-hakbang sa calculator para sa mga tagapag-ayos, ipinaliwanag sa totoong screen.',
      h1: 'Paano gamitin', lead: 'Ipinapakita ng pulang kahon kung saan nalalapat ang bawat hakbang. Pindutin ang alinmang bahagi o pindutin ang «Susunod» para makita ang lahat.',
      pins: ['Ilagay ang kabuuang gastos. Itinatakda ng «I-round sa» ang yunit kung saan iro-round ang mga halaga.', 'Gamitin ang + at − para itakda ang kabuuang bilang ng tao (kasama ang mga tagapag-ayos) at ang bilang ng tagapag-ayos.', 'Piliin ang sobrang gusto ng mga tagapag-ayos: bawat tagapag-ayos o kabuuan para sa lahat ng tagapag-ayos.', 'Piliin ang diskwento ng tagapag-ayos: 30%, kalahati, libre o anumang porsiyento. Pindutin muli para alisin.', 'Pindutin ang «Kuwentahin» para makita ang resulta.', 'Makikita mo kung magkano ang binabayaran ng mga bisita at tagapag-ayos, ang nakolektang kabuuan at ang sobra. May lalabas na maliit na paalala kapag mataas ang halaga.'],
      tryIt: 'Buksan ang calculator', done: '✓ Iyan na ang lahat ng hakbang', nav: ['Hakbang ', '◀ Bumalik', 'Susunod ▶'],
    },
    calcPage: {
      title: 'Paano kinukuwenta | Kanji Warikan', description: 'Kung paano tinutukoy ng Kanji Warikan ang bahagi ng bawat tao, ipinaliwanag gamit ang mga diagram at halimbawa.',
      h1: 'Paano kinukuwenta', lead: 'Hinahanap namin ang pinakamaliit na halaga bawat bisita na makakakolekta pa rin ng kailangang pera.',
      stepsH: 'Apat na hakbang',
      steps: ['Tukuyin ang kailangang halaga\ngastos + gustong sobra', 'Itaas ang halaga ng bisita\nisang yunit ng pag-round bawat beses', 'Hanapin ang halaga ng tagapag-ayos\nhalaga ng bisita × (1 − diskwento)\ni-round pababa', 'Kunin ang unang halaga ng bisita\nna sapat ang makolekta'],
      legend: { cost: 'Gastos', profit: 'Sobra', guest: 'Halaga ng bisita', org: 'Halaga ng tagapag-ayos' },
      exH: 'Halimbawa', exIntro: `Gastos ${n.E}, 10 tao (1 tagapag-ayos), hindi nagbabayad ang tagapag-ayos, sobra ${n.P}`,
      barCaption: 'Nakolekta = gastos + sobra',
      exRows: [`Kailangan: ${n.E} + ${n.P} = ${n.need}`, `9 bisita × ${n.prev} = ${n.prevSum} → kulang`, `9 bisita × ${n.g} = ${n.gSum} → sapat!`, `Nagbabayad ang tagapag-ayos ng ${n.f(0)}. Sobra = ${n.gSum} − ${n.E} = ${n.profit}`],
      noteH: 'Dapat malaman', notes: ['Hindi kailanman kukulangin ang pambayad sa gastos.', 'Dahil nira-round ang halaga sa piniling yunit, puwedeng lumampas nang kaunti ang sobra sa inilagay mo.'],
    },
  },
  fig: {
    keisha: ['Bar chart para sa 10 tao: ang 2 tagapag-ayos ay nagbabayad ng ¥1,700 bawat isa, ang 8 pang tao ay ¥3,400 bawat isa.', '¥30,000 para sa 10 tao, kalahating presyo ang 2 tagapag-ayos (itinaas sa ¥100).', 'Halaga bawat tao (¥30,000 / 10 tao)', 'Tgp.', '2 tagapag-ayos = kalahati / ang 8 pa = pantay'],
    shukin: ['Paghahati ng ¥10,000 sa 3 tao: pababa ang round ay ¥3,333 (kulang ng ¥1); pataas ay ¥3,334 (sobra ng ¥2).', '¥10,000 ÷ 3 = ¥3,333.33… Magpasya muna kung paano haharapin ang sobra.', '¥10,000 ÷ 3 tao: ang natira', 'I-round pababa', '¥3,333 × 3', '= ¥9,999 (kulang ng ¥1)', '→ nag-aabono ang tagapag-ayos ng ¥1', 'I-round pataas', '¥3,334 × 3', '= ¥10,002 (sobra ng ¥2)', '→ itabi / sa susunod'],
    joshi: ['Sarbey kung paano binabayaran ang mga salu-salo sa kompanya: hatian nang pantay 37%, gastos ng kompanya 27%, ang nakatatanda ang nagbabayad 21%.', 'Paano binabayaran ang salu-salo sa kompanya (sarbey ng Basement Ups; walang petsa ang artikulo).', 'Paano binabayaran ang salu-salo sa kompanya?', 'Hatian nang pantay', 'Gastos ng kompanya', 'Nakatatanda ang nagbabayad'],
    world: ['Kung paano hinaharap ng apat na bansa ang bayarin. Korea: kadalasang ang mas nakatataas ang nagbabayad. China: ang punong-abala ang nagbabayad. Germany: boluntaryo ang tip, karaniwan ang pag-round pataas. US: idinadagdag ang tip.', 'Nag-iiba ayon sa bansa, henerasyon at okasyon. Mga hilig lamang ang mga ito.', 'Korea', 'Nagbabayad ang nakatataas / punong-abala', 'Mas madalas maghati ang kabataan', 'China', 'Kadalasan ang punong-abala ang nagbabayad', 'Hatian: sa malalapit na kaibigan', 'Germany', 'Boluntaryo ang tip', 'Karaniwan ang pag-round pataas', 'US', 'Idinadagdag ang tip sa bayarin', 'Tingnan kung kasama na'],
    dutch: ['Paghahambing ng dalawang teorya. Walang nakitang patunay para sa teorya ng insulto mula sa mga digmaang Ingles–Olandes; mas malamang daw ang pinagmulan sa slang ng Amerika noong ika-19 na siglo.', 'Unang naitala ang «Dutch treat» noong 1873 at ang «go Dutch» noong 1914.', 'Ang popular na kuwento', 'Insulto mula sa', 'mga digmaang Ingles–Olandes', '→ walang nakitang patunay', 'Mas malamang na pananaw', 'Slang ng Amerika noong ika-19 na siglo', 'Unang lumabas sa pahayagan noong 1873', '→ pinagtatalunan ang kahulugan ng «Dutch»'],
    history: ['Timeline: «kakushutsu» sa huling bahagi ng panahon ng Muromachi, «warimae» noong 1737, «warimae kanjo» noong 1867, «warikan» noong 1925.', 'Ang mga taon ay ang pinakamatandang kumpirmadong halimbawa sa isang malaking diksyunaryong Hapones, hindi kinakailangang simula ng paggamit ng salita.', 'ika-16 na siglo', 'kakushutsu', '1737', 'warimae', '1867', 'warimae kanjo', '1925', 'warikan', 'Pinaikling anyo ng «warimae kanjo» ang «warikan»'],
    nomanai: ['Tatlong paraan: pare-parehong magbabayad ang lahat, bahagyang mas mababa ang bayad ng hindi umiinom, o hiwalay na kukuwentahin ang inumin.', 'Walang iisang tamang sagot. Magpasya muna at isulat sa imbitasyon.', 'Pantay para sa lahat', 'Simple', 'pero maaaring may magreklamo', 'Mas mura para sa hindi umiinom', 'Diskwentong ¥500–1,000', 'Ipaalam nang maaga', 'Hiwalay ang inumin', 'Bayad ayon sa ininom', 'Mas maraming abala'],
    alcohol: ['Mga halimbawa ng purong alak: ang 500 ml na beer na 5% ay 20 g, ang 350 ml na chuhai na 7% ay 19.6 g, ang 500 ml na chuhai na 7% ay 28 g, at ang isang go (180 ml) ng sake na 15% ay 21.6 g.', 'Pormula: dami (ml) × porsiyento ng alak ÷ 100 × 0.8. Nag-iiba ang porsiyento ayon sa produkto.', 'Purong alak sa mga karaniwang inumin', 'Beer 5% 500 ml', 'Lata ng chuhai 7% 350 ml', 'Lata ng chuhai 7% 500 ml', 'Sake 15% 1 go (180 ml)'],
  },
  extra: {
    'keisha-warikan#1': ['Ang apat na hakbang ng hatian na may antas.', 'Laging pareho ang mga hakbang. Kung magbago ang bilang ng tao, ulitin lang nang sunud-sunod.', 'Paano kuwentahin', 'Tukuyin ang kabuuang gastos', 'Tukuyin ang diskwento ng tagapag-ayos', 'Ipamahagi ang kulang sa iba', 'I-round pataas sa ¥100 para kaunti ang sukli'],
    'keisha-warikan#2': ['Halimbawang kuwenta: ¥30,000, 10 tao, 2 tagapag-ayos na kalahating presyo.', 'Nagbabayad ng ¥3,400 ang 8 pa at ¥1,700 ang mga tagapag-ayos. Sobra ng ¥600 ang makokolekta.', 'Halimbawang kuwenta (¥30,000, 10 tao)', 'Batayan: ¥30,000 ÷ 10 = ¥3,000', 'Tagapag-ayos na kalahati: ¥1,500 × 2 = ¥3,000', 'Natitira: ¥30,000 − ¥3,000 = ¥27,000', '¥27,000 ÷ 8 = ¥3,375 → ¥3,400', 'Kabuuan: 3,400×8 + 1,700×2 = ¥30,600'],
    'kanji-shukin-tips#1': ['Paghahambing ng mga paraan sa natitira kapag hinati sa tatlo ang ¥10,000.', 'Magkaibang kulang o sobra ang iniiwan ng parehong ¥10,000 ayon sa patakaran.', 'Paghahati ng ¥10,000 sa tatlong tao', '¥10,000 ÷ 3 = ¥3,333.33…', 'Pababa: ¥3,333 × 3 = ¥9,999 (kulang ng ¥1)', 'Pataas: ¥3,334 × 3 = ¥10,002 (sobra ng ¥2)', 'Sa ¥100: ¥3,400 × 3 = ¥10,200 (sobra ng ¥200)'],
    'kanji-shukin-tips#2': ['Daloy ng pangongolekta na hindi ka mag-aabono para sa lahat.', 'Ianunsyo muna ang halaga at itala ang lahat para walang gulo sa kalaunan.', 'Daloy na walang abonong para sa lahat', 'Sa pagpapareserba, itanong kung puwedeng hiwalay ang bayad', 'Ianunsyo nang maaga ang halaga at paraan ng bayad', 'Mangolekta sa araw mismo o bago nito', 'Itala kung sino ang nagbayad ng magkano'],
    'joshi-futan#1': ['Sarbey kung paano binabayaran ang mga salu-salo sa kompanya: hatian nang pantay 37%, gastos ng kompanya 27%, ang nakatatanda ang nagbabayad 21%.', 'Sarbey ng Basement Ups (ayon sa binanggit na artikulo).', 'Sino ang nagbabayad ng salu-salo sa kompanya?', 'Hatian ng bayarin', 'Gastos ng kompanya', 'Nakatatanda ang nagbabayad'],
    'joshi-futan#2': ['Halimbawa na may mga multiplier: mga manager ×1.5, mga junior ×0.8, mga tagapag-ayos ×0.5.', 'Dahil hinahati sa kabuuan ng mga multiplier, gumagana ang parehong mga hakbang sa anumang bilang ng tao.', 'Halimbawang kuwenta (¥30,000, 10 tao)', 'Kabuuan: 2×1.5 + 6×0.8 + 2×0.5 = 8.8', 'Batayan: ¥30,000 ÷ 8.8 ≈ ¥3,409', 'Mga manager (×1.5) ≈ ¥5,114 → ¥5,200', 'Mga junior (×0.8) ≈ ¥2,727 → ¥2,800', 'Mga tagapag-ayos (×0.5) ≈ ¥1,705 → ¥1,800', 'Kabuuan: 10,400 + 16,800 + 3,600 = ¥30,800'],
    'sekai-warikan#1': ['Pangkalahatang tanaw kung paano nagbabayad sa iba’t ibang bansa.', 'Pangkalahatang hilig lamang. Kahit sa iisang bansa, nag-iiba ayon sa henerasyon at sitwasyon.', 'Kung paano karaniwang nagbabayad', 'Korea: nagbabayad ang nakatataas o punong-abala (naghahati rin ang kabataan)', 'China: nagbabayad ang nag-imbita (punong-abala)', 'Germany: boluntaryo ang tip; ni-round pataas ang bayarin', 'US: idinadagdag ang tip sa presyo ng pagkain'],
    'sekai-warikan#2': ['Halimbawang kuwenta: paghahati ng bayarin sa US na may tip sa apat na tao.', 'Halimbawa lamang ang 18% na tip; nag-iiba ang aktuwal na rate ayon sa lugar.', 'Hatian na may tip (4 na tao, $100)', 'Pagkain: $100', 'Tip (hal. 18%): $100 × 0.18 = $18', 'Kabuuan: $100 + $18 = $118', 'Bawat tao: $118 ÷ 4 = $29.50'],
    'going-dutch#1': ['Timeline ng pariralang «Dutch».', 'Popular na kuwento ang teorya ng mga digmaan noong ika-17 siglo na walang patunay.', 'Timeline ng «Dutch»', 'Ika-17 siglo: mula sa mga digmaang Ingles–Olandes? (walang patunay)', '1873: unang «Dutch treat» (pahayagan sa US)', '1914: naitala ang «go Dutch»', 'Ngayon: karaniwan din ang «split the bill»'],
    'warikan-rekishi#1': ['Mga taon mula sa unang tala ng bawat salita hanggang 2026.', 'Binibilang mula sa taon ng unang paggamit ayon sa diksyunaryo; maaaring mas matanda ang mga salita.', 'Gaano «katanda» ang mga salita (hanggang 2026)', 'Warimae: 2026 − 1737 = 289 taon', 'Warimae-kanjō: 2026 − 1867 = 159 taon', 'Warikan: 2026 − 1925 = 101 taon'],
    'nomanai-hito#1': ['Halimbawang kuwenta: ¥1,000 na diskwento para sa hindi umiinom.', 'Ipinamamahagi sa mga umiinom ang diskwento.', 'Halimbawang kuwenta (set na ¥5,000, 12 tao)', 'Diskwento: ¥1,000 × 3 = ¥3,000', 'Dagdag bawat umiinom: ¥3,000 ÷ 9 ≈ ¥333', 'Mga umiinom: 5,000 + 333 = ¥5,333 → ¥5,400', 'Mga hindi umiinom: 5,000 − 1,000 = ¥4,000', 'Kabuuan: 5,400×9 + 4,000×3 = ¥60,600'],
    'jun-arukoru#1': ['Purong alak na kinuwenta gamit ang pormula.', 'Pormula: ml × porsiyento (%) ÷ 100 × 0.8. Tingnan ang porsiyento sa label.', 'Paggamit ng pormula', 'Beer 5% 500 ml: 500×5÷100×0.8 = 20 g', 'Chuhai 7% 350 ml: 350×7÷100×0.8 = 19.6 g', 'Chuhai 7% 500 ml: 500×7÷100×0.8 = 28 g', 'Sake 15% 180 ml: 180×15÷100×0.8 = 21.6 g'],
    'jun-arukoru#2': ['Mga paghahanda para makasali nang mapayapa ang mga hindi umiinom.', 'Pinakamahalaga ang huwag pilitin ang sinuman na uminom.', 'Gawing kumportable ang mga hindi umiinom', 'Isulat sa imbitasyon na «may mga inuming walang alak»', 'Pagkaupo, tanungin muna ang bawat isa kung ano ang gustong inumin', 'Huwag pilitin uminom o magsalin nang hindi nagtatanong', 'Tukuyin nang maaga ang diskwento para sa hindi umiinom'],
    'kousei-haibun#0': ['Halimbawa ng D’Hondt: 6 na upuan para sa 4 na partido.', 'Hatiin ang mga boto sa 1, 2, 3 … at kunin ang 6 na pinakamalaking resulta.', 'Halimbawa ng D’Hondt (6 na upuan)', 'A 10,000: 10,000 / 5,000 / 3,333 / 2,500 → 4 na upuan', 'B 4,500: 4,500 / (2,250) → 1 upuan', 'C 3,000: 3,000 / (1,500) → 1 upuan', 'D 1,000: (1,000) → 0 upuan', 'Ang anim na pinakamalaki: 10,000, 5,000, 4,500, 3,333, 3,000, 2,500'],
    'kousei-haibun#1': ['Mga hakbang ng pamamaraang D’Hondt.', 'Kung susundin ang mga hakbang, iisa ang resulta ng sinuman.', 'D’Hondt sa apat na hakbang', 'Hatiin ang bilang ng bawat grupo sa 1, 2, 3 …', 'Ayusin ang lahat ng resulta mula pinakamalaki', 'Kumuha mula sa itaas ng kasindami ng ipamamahagi', 'Ang bilang na nakuha ng bawat grupo ang bahagi nito'],
    'kousei-haibun#2': ['Halimbawang kuwenta: 10 premyo para sa 3 departamento (12, 7 at 3 tao).', 'Dito, parehong nagbibigay ng 6, 3 at 1 ang D’Hondt at ang pinakamalaking natira.', '10 premyo (A 12, B 7, C 3 tao)', 'D’Hondt A: 12, 6, 4, 3, 2.4, 2 → 6', 'D’Hondt B: 7, 3.5, 2.33 → 3 / C: 3 → 1', 'Pinakamalaking natira: 22 ÷ 10 = 2.2 tao bawat premyo', 'A 5.45 / B 3.18 / C 1.36 → 5, 3, 1', 'Ang huling premyo kay A (pinakamalaking desimal .45) → 6, 3, 1'],
    'kaihi-takasugi#0': ['Paghahambing kung ilang beses ng batayang presyo ang binabayaran ng bawat bisita kapag nagbago ang sobra.', 'Halimbawa: ¥30,000, 10 tao (1 tagapag-ayos). Lumalabas ang paalala mula 1.2.', 'Ilang beses ng batayang presyo?', 'Pantay lahat', 'Tgp. libre, sobrang ¥0', 'Tgp. libre, sobrang ¥3,000', 'Tgp. libre, sobrang ¥6,000'],
    'kaihi-takasugi#1': ['Halimbawa ng batayang presyo at multiple.', 'Sa sobrang ¥3,000, humigit-kumulang 1.23 beses ng batayang presyo ang binabayaran ng mga bisita.', 'Halimbawang kuwenta (¥30,000, 10 tao, libre ang tagapag-ayos)', 'Batayang presyo: 30,000 ÷ 10 = ¥3,000', 'Sobrang ¥3,000: hatiin ang ¥33,000 sa 9', '33,000 ÷ 9 = ¥3,667 → ¥3,700', 'Multiple: 3,700 ÷ 3,000 ≈ 1.23', 'Lampas sa 1.2, kaya lumalabas ang paalala'],
    'kaihi-takasugi#2': ['Ano ang isusulat sa imbitasyon.', 'Mas madaling tanggapin ang halaga kapag alam ang dahilan.', 'Ano ang isusulat sa imbitasyon', 'Banggitin ang kabuuang gastos at bilang ng tao', 'Banggitin ang diskwento ng tagapag-ayos, kung mayroon', 'Banggitin ang yunit ng pag-round (hal. ¥100)', 'Kung may sobra, sabihin kung para saan ito'],
  },
  articles: [
    {
      slug: 'keisha-warikan',
      title: 'Paano maghati ng bayarin nang may antas: diskwento ng tagapag-ayos at pag-round, may mga halimbawa',
      description: 'Ano ang hatian na may antas («keisha warikan»), paano ito kuwentahin nang hakbang-hakbang gamit ang totoong numero, ano ang gagawin sa natira sa pag-round, at gaano katanda ang salitang «warikan».',
      lead: 'Sa hatian na may antas, magkakaiba ang binabayaran ng bawat tao. Ang pinakakaraniwang anyo ay ang pagbibigay ng diskwento sa tagapag-ayos (ang tinatawag na «kanji»).',
      sections: [
        { h: 'Ano ang hatian na may antas?', p: [
          'Sa karaniwang hatian, pare-pareho ang binabayaran ng lahat. Sa hatian na may antas, nakadepende ang halaga sa papel o posisyon. Halimbawa, mas kaunti ang binabayaran ng tagapag-ayos na nagpareserba ng lugar at nangolekta ng pera.',
          'Walang takdang patakaran. «Kalahati ang bayad ng tagapag-ayos» o «1.5 beses ang bayad ng boss» ay mga karaniwang halimbawa, pero magkasundo sa isang bagay na komportable sa lahat.',
        ] },
        { h: 'Ang mga hakbang', p: [
          '(1) Tukuyin ang kabuuang gastos. (2) Tukuyin ang diskwento ng tagapag-ayos. (3) Ipamahagi sa iba pang kalahok ang kulang na dulot ng diskwento. (4) I-round pataas sa ¥100 o katulad para kaunti ang sukli.',
          'Ang hakbang (3) ang madalas magkamali kapag kinuwenta nang mano-mano, dahil bihirang eksakto ang resulta. Iniiwasan ito ng calculator.',
        ] },
        { h: 'Halimbawa: ¥30,000, 10 tao, 2 tagapag-ayos na kalahating presyo', p: [
          'Ang batayang halaga ay ¥30,000 ÷ 10 = ¥3,000. Kung kalahati (¥1,500) ang bayad ng 2 tagapag-ayos, ¥3,000 lang ang naiaambag nilang dalawa. Ang natitirang ¥27,000 ay dapat bayaran ng 8 pang tao: ¥3,375 bawat isa.',
          'Kapag itinaas sa ¥100, nagbabayad ng ¥3,400 bawat isa ang 8 pa at ¥1,700 bawat isa ang mga tagapag-ayos (kalahati, itinaas sa parehong paraan). Ang kabuuan ay ¥3,400 × 8 + ¥1,700 × 2 = ¥30,600, ibig sabihin ¥600 na higit sa gastos.',
          'Bago mangolekta, magpasya kung ano ang gagawin sa ¥600 na ito: ilipat sa susunod na okasyon o iwan sa tagapag-ayos.',
        ] },
        { h: 'Mga dapat tandaan', p: [
          'Sabihin sa lahat ang tungkol sa diskwento bago mangolekta, kasama ang maikling dahilan; mas madali itong tanggapin.',
          'Kung malaki ang pagkakaiba, may ilang maiisip na hindi ito patas. Pagkatapos ng diskwento, suriin kung ilang beses ng batayang halaga ang binabayaran ng iba. Ipinapakita ng Kanji Warikan ang ratio na ito sa resulta.',
        ] },
        { h: 'Aming kuwenta: magkano ang dagdag sa iba kung kalahati o libre ang tagapag-ayos?', p: [
          'Kinuwenta namin sa calculator ng site na ito ang isang salu-salo na ¥4,000 bawat tao (kabuuan = ¥4,000 × bilang ng tao) na may 1 tagapag-ayos, ni-round pataas sa ¥100.',
          'Kapag kalahati ang bayad ng tagapag-ayos, nagbayad ang iba ng ¥4,600 sa 4 na tao (1.15×), ¥4,400 sa 6 (1.10×), ¥4,300 sa 10 (1.07×), at ¥4,200 sa 20 (1.05×). Kapag libre ang tagapag-ayos: ¥5,400 sa 4 (1.35×), ¥4,800 sa 6 (1.20×), ¥4,500 sa 10 (1.13×), at ¥4,300 sa 20 (1.07×).',
          'Sa maliliit na grupo talaga ramdam ang pagkakaiba. Kapag lampas 10 tao, kahit libre ang tagapag-ayos, mga ¥500 lang ang dagdag bawat isa.'
        ] },
        { h: 'Ang aming panuntunan: kapag lumampas sa 1.2×, palitan ang diskwento', p: [
          'Sa mga numero sa itaas, kapag libre ang tagapag-ayos, umaabot ang iba sa 1.2 beses ng batayang halaga kapag 6 na tao o kulang ang grupo. Sa puntong iyon, normal lang na may makaramdam na medyo mahal.',
          'Gawing kalahati ang bayad sa halip na libre, o hatiin ang pagiging tagapag-ayos sa 2 tao. Mas madali ang usapan kung titingnan ang "ilang beses ng batayang halaga" na makikita sa resulta.'
        ] },
      ],
      tips: [
        { h: 'Ang «Warikan» ay pinaikling anyo ng «warimae kanjo»', p: 'Sinasabi ng mga diksyunaryo na pinaikling anyo ng «warimae kanjo» ang «warikan». Ang mga unang kumpirmadong halimbawa sa Nihon Kokugo Daijiten ay sinasabing 1737 para sa «warimae», 1867 para sa «warimae kanjo» at 1925 para sa «warikan». Kaya mas matanda ang salita kaysa sa panahon ng Showa.' },
        { h: 'Magpasya kung kanino mapupunta ang natira bago pa ito lumitaw', p: 'Kapag nag-iwan ng ilang daang yen ang pag-round pataas, magsisimulang magtanong ang mga tao ng «kanino ito?». Ang isang linya sa abiso ng koleksyon — «sa tagapag-ayos ang natira» o «ililipat sa susunod» — ay pumipigil sa away.' },
      ],
      faq: [
        { q: 'Mula sa ilang tao puwede nang maghati nang may antas?', a: 'Mula sa 2 tao. Habang dumarami ang tao, lumiliit ang bahagi ng diskwentong sinasalo ng bawat isa.' },
        { q: 'Magkano dapat ang diskwento ng tagapag-ayos?', a: 'Walang patakaran. Karaniwang halimbawa ang kalahati o libre, pero magpasya kasama ang mga kalahok.' },
        { q: 'Ano ang gagawin sa perang natira sa pag-round pataas?', a: 'Magpasya bago mangolekta. Maaari itong ilipat sa susunod na okasyon o iwan sa tagapag-ayos.' },
        { q: 'Puwede bang kuwentahin ang hatian na may antas gamit ang app o online tool?', a: 'Oo. Sa Kanji Warikan, ilalagay mo ang gastos, bilang ng tao, at diskwento ng tagapag-ayos, at ipapakita nito ang babayaran ng bisita at tagapag-ayos, naka-round sa ¥100 o iba pa. Walang kailangang pag-sign up.' },
      ],
      sources: ['MoneyForward: pinagmulan ng salitang «warikan» (nagbibigay ng mga taon ng unang paglitaw mula sa Nihon Kokugo Daijiten; sa wikang Hapones)'],
    },
    {
      slug: 'kanji-shukin-tips',
      title: 'Limang tip para mas madaling mangolekta ng pera ang tagapag-ayos: pag-round at hatian na walang cash',
      description: 'Limang tip para bawasan ang natira, barya at pag-aabono mula sa sariling bulsa. Kasama ang apat na paraan sa natitira at mga resulta ng sarbey tungkol sa hatian na walang cash.',
      lead: 'Ang pangongolekta ng pera ang pinakaikinababahala ng mga tagapag-ayos. Maaaring gumaan ang pasanin sa ilang maliliit na gawi.',
      sections: [
        { h: '1. Itakda muna ang patakaran sa pag-round', p: [
          'May apat na paraan sa natitira: i-round pababa, i-round pataas, bumawi ang tagapag-ayos, o hatian na may antas. Kapag hinati ang ¥10,000 sa 3 tao, ¥3,333.33… ang lalabas: kulang ng ¥1 ang pababa (¥3,333), sobra ng ¥2 ang pataas (¥3,334).',
          'Ilang yen hanggang ilang daang yen lang ang pagkakaiba, pero kung napagpasyahan na kung sino ang sasalo at ano ang gagawin sa sobra, mas mapapadali ang pangongolekta.',
        ] },
        { h: '2. I-round sa ¥100', p: [
          'Halos walang sukli kapag itinaas sa ¥100, pero may matitirang ilang daang yen. Isulat sa abiso kung ililipat sa susunod na okasyon ang sobra o mananatili sa tagapag-ayos.',
        ] },
        { h: '3. Ianunsyo ang halaga nang maaga', p: [
          'Kung sasabihin ang halaga bago ang araw, makapaghahanda ng pera ang mga tao. Kung walang cash ang koleksyon, ipadala kasama ang account o payment ID.',
        ] },
        { h: '4. Bawasan ang pag-aabono', p: [
          'Kung ang tagapag-ayos ang magbabayad ng lahat nang maaga, mabigat ang pasanin at siya rin ang may panganib kung hindi dumating ang pera. Para sa malalaking grupo, itanong sa restawran sa pagpapareserba kung puwedeng hiwalay ang bayad.',
        ] },
        { h: '5. Ipaubaya sa tool ang kuwenta at talaan', p: [
          'Madaling magkamali sa hatian na may antas at diskwento kung mano-mano ang kuwenta. Nagbibigay ang calculator ng mabilis at tamang sagot. Kung itatala mo sa «Aking Pahina» kung sino ang nagbayad ng magkano, makikita mo ulit sa susunod.',
        ] },
        { h: 'Aming kuwenta: gaano lumalaki ang sobra kapag mas malaki ang pag-round?', p: [
          'Para sa grupo ng 10, kinuwenta namin ang lahat ng gastos mula ¥20,000 hanggang ¥60,000 kada ¥10 (walang diskwento, round pataas). Ang karaniwang sobra ay ¥45 sa yunit na ¥10, ¥495 sa ¥100, ¥2,494 sa ¥500, at ¥4,994 sa ¥1,000.',
          'Sa 20 tao, karaniwang ¥995 sa ¥100 at ¥9,994 sa ¥1,000. Sa madaling salita, ang karaniwang sobra ay "bilang ng tao × yunit ÷ 2". Pinapadali ng ¥1,000 ang sukli, pero puwedeng umabot halos ¥10,000 ang sobra, kaya pagpasyahan muna kung saan ito gagamitin.'
        ] },
        { h: 'Isang diskarte: kapag nagtatapos sa 500 ang halaga, isang barya lang ang sukli', p: [
          'Kung lahat ay magbabayad ng ¥1,000 na papel, ang ¥3,300 o ¥4,300 ay nangangailangan ng ¥700 na sukli: 3 barya (isang ¥500 at dalawang ¥100). Ang ¥3,400 ay 2. Ang ¥3,500 o ¥4,500 ay isang ¥500 na barya lang.',
          'Para sa 10 tao, sapat nang maghanda ng 10 barya na ¥500. Kung may kaunting luwag ang budget, sulit pag-isipan ang pag-round sa ¥500.'
        ] },
      ],
      tips: [
        { h: 'Gawi pa rin ng nakararami ang pangongolekta na walang cash?', p: 'Sa sarbey ng Ateam noong 2022 (edad 15 pataas, 645 sagot), 25.4% ang nagbayad nang walang cash nang ibigay ang pera sa kolektor — humigit-kumulang 1 sa 4 na tao. Ang pinakakaraniwang paraan ay indibidwal na transfer sa PayPay.' },
        { h: 'Malaki ang pagkakaiba ng resulta ayon sa tinanong', p: 'Sa sarbey noong 2024 sa mga empleyado ng SoftBank, halos 70% ang naghati ng bayarin sa pamamagitan ng PayPay transfer. Sa kabilang banda, iniulat ng Forbes JAPAN na «mahigit 80% ang cash pa rin ang bayad». Magkakaiba ang resulta ng magkakaibang grupo, kaya huwag ipagpalagay na walang cash ang grupo mo. Iwanang opsyon ang cash sa pangongolekta.' },
      ],
      faq: [
        { q: 'Mas mabuti bang mangolekta nang maaga o sa araw mismo?', a: 'Sa malaking grupo, maaaring mas madali ang pangongolekta nang maaga sa pamamagitan ng transfer. Sa maliit na grupo, puwede na ang sa araw mismo. Pumili ayon sa kapaligiran ng okasyon.' },
        { q: 'Paano kung may hindi magbayad?', a: 'Manatiling kalmado at makipag-ugnayan sa tao nang pribado. Nakatutulong ang pagpapakita ng paghahati ng halaga.' },
        { q: 'Ano ang pinakamadaling paraan ng paniningil?', a: 'Ianunsyo nang maaga ang halaga at maningil sa pasukan, o pakiusapang magpadala nang maaga sa payment app. Sa dalawang paraan, nababawasan ang sukli kapag ni-round sa ¥100 o iba pa.' },
      ],
      sources: ['Ateam: sarbey tungkol sa hatian na walang cash (Hunyo 2022; sa wikang Hapones)', 'SoftBank News (Enero 29, 2024; sa wikang Hapones)', 'Forbes JAPAN: «Mahigit 80% ng mga hatian ay cash pa rin» (sa wikang Hapones)', 'Curythm: pagharap sa natira, paghahambing ng 4 na paraan (sa wikang Hapones)'],
    },
    {
      slug: 'joshi-futan',
      title: 'Pagpapabayad nang mas malaki sa mga nakatataas sa salu-salo sa kompanya: pagtatakda ng ratio gamit ang mga multiplier',
      description: 'Paano gumamit ng mga multiplier para itakda kung gaano kalaki ang dagdag na babayaran ng isang manager o nakatatandang katrabaho sa salu-salo ng kompanya, may halimbawang kuwenta at mga resulta ng sarbey kung paano binabayaran ang mga salu-salo sa kompanya.',
      lead: 'Sa mga salu-salo sa kompanya, madalas mas malaki ang binabayaran ng mga manager at nakatatanda. Walang takdang ratio; narito ang ilang paraan ng pag-iisip.',
      sections: [
        { h: 'Walang takdang patakaran', p: [
          'Walang batas o patakaran na nagsasabi kung gaano kalaki ang dapat idagdag na bayad ng nakatataas. Magpasya ayon sa nakasanayan ng kompanya at departamento, sa halaga, at sa nararamdaman ng mga kalahok.',
        ] },
        { h: 'Pinananatiling simple ng mga multiplier ang kuwenta kapag nagbago ang bilang ng tao', p: [
          '(1) Tukuyin ang batayang halaga. (2) Para sa bawat posisyon, tukuyin kung ilang beses ng batayang halaga ang babayaran. (3) Hatiin ang gastos sa kabuuan ng mga multiplier. Kung magbago ang bilang ng tao, ulitin lang ang tatlong hakbang na ito.',
          'Halimbawa: ¥30,000, 10 tao. 2 manager ×1.5, 6 junior na empleyado ×0.8, 2 tagapag-ayos ×0.5. Ang kabuuan ng mga multiplier ay 2×1.5 + 6×0.8 + 2×0.5 = 8.8. Ang batayang halaga ay ¥30,000 ÷ 8.8 ≈ ¥3,409.',
          'Humigit-kumulang ¥5,114 ang binabayaran ng mga manager, ¥2,727 ang mga junior at ¥1,705 ang mga tagapag-ayos. Kapag itinaas sa ¥100: manager ¥5,200, junior ¥2,800, tagapag-ayos ¥1,800. Ang kabuuan ay ¥10,400 + ¥16,800 + ¥3,600 = ¥30,800, ibig sabihin ¥800 na higit.',
        ] },
        { h: 'Huwag lumampas sa mga multiplier', p: [
          'Kung malaki ang pagkakaiba, nagiging okasyon ang salu-salo na kayang daluhan lang ng may kakayahan. Mas madaling i-adjust kung magsisimula sa humigit-kumulang ×1.2–1.5 para sa mga manager. Magaspang na gabay ito, hindi patakaran.',
        ] },
        { h: 'Sabihin nang maaga', p: [
          'Ipaliwanag nang maaga ang dahilan ng mga halaga sa mga manager at sa mga junior. Mahirap magbayad nang bukal sa loob kung sa oras na ng singil malalaman.',
        ] },
        { h: 'Aming kuwenta: kapag 1.5× ang boss, ¥200 lang ang natitipid ng iba', p: [
          'Sa hapunang ¥40,000 para sa 10 na may 1 boss, ¥4,000 bawat tao ang batayan. Sa 1.5×, ¥5,800 ang boss at ¥3,800 ang iba; sa 2×, ¥7,300 at ¥3,700; sa 3×, ¥10,000 at ¥3,400.',
          'Nagdadagdag ang boss ng ¥1,800, pero ¥200 lang ang natitipid ng bawat isa. Sa 5 tao, ¥300 ang tipid; sa 20, ¥100. Sa malaking grupo, mas pakikisama ang dagdag ng boss kaysa diskwento, at iyon ang dapat isipin sa paghiling.'
        ] },
        { h: 'Magpasalamat sa naidulot nito, hindi sa halaga', p: [
          'Ang "salamat po sa dagdag na bayad" lang ay medyo pormal. Mas tumatama ang tulad ng "dahil po sa inyo, ¥3,800 lang ang binayaran ng mga bago at nakasama nang maluwag ang mga nasa ikalawang taon".',
          'Maganda ring gawin ito sa 2 pagkakataon: ilang salita mula sa tagapag-ayos sa dulo ng kainan, at mensahe kinabukasan.'
        ] },
      ],
      tips: [
        { h: 'Ang pinakakaraniwang paraan ng pagbabayad ng salu-salo sa kompanya ay hatian nang pantay', p: 'Sa sarbey ng Basement Ups, ganito binabayaran ang mga salu-salo sa kompanya: hatian nang pantay 37%, gastos ng kompanya 27%, ang nakatatanda ang nagbabayad 21% (walang petsa ang artikulong nagpakilala nito). Hindi pangunahing padron ang «boss ang nagbabayad para sa lahat».' },
        { h: 'Bahagyang higit sa kalahati ang gustong ilibre ng nakatataas', p: 'Sa sarbey ng Mynavi News noong 2017 (303 tao), 57.8% ang sumagot na gusto nilang ilibre sila ng kanilang nakatataas at 42.2% ang sumagot na hindi. Mahigit 4 sa 10 tao ang hindi umaasa nito. Kahit mas malaki ang bayad ng nakatataas, nababawasan ang pagkailang kapag pinananatili ang halaga sa antas na madaling sabihan ng «salamat».' },
      ],
      faq: [
        { q: 'Ilang beses na mas malaki ang karaniwang binabayaran ng nakatataas?', a: 'Walang karaniwang bilang. May mga halimbawa tulad ng ×1.2–1.5, pero sundin ang nakasanayan ng kompanya ninyo.' },
        { q: 'Sinusuportahan ba ng Kanji Warikan ang mga multiplier?', a: 'Hinahayaan ka ng Kanji Warikan na itakda ang diskwento ng tagapag-ayos at ang sobra. Ipinapakita rin nito kung ilang beses ng batayang halaga ang binabayaran ng iba.' },
        { q: 'Paano hihilingin sa boss na magbayad nang mas malaki?', a: 'Karaniwan, nagtatanong muna ang tagapag-ayos: "Ayos lang po ba kung medyo dagdagan ninyo ngayon?" Mas madaling magpasya kung may mungkahing ratio o halaga.' },
      ],
      sources: ['Financial Field: «Naging boss ko ang nasasakupan ko…» (sarbey ng Basement Ups; sa wikang Hapones)', 'Mynavi News: «Gusto mo bang ilibre ka ng nakatataas mo?» (2017; sa wikang Hapones)'],
    },
    {
      slug: 'sekai-warikan',
      title: 'Paano naghahati ng bayarin sa buong mundo: Korea, China, Germany at US',
      description: 'Sa Korea ang nakatataas ang nagbabayad, sa China ang punong-abala, sa Germany boluntaryo ang tip at karaniwan ang pag-round pataas, sa US idinadagdag ang tip. Mga pagkakaiba sa kultura sa pagbabayad, may mga pinagmulan.',
      lead: 'Kahit karaniwan ang paghahati ng bayarin sa Japan, malaki ang pagkakaiba ng ideya kung «sino ang magbabayad» sa buong mundo. Kapaki-pakinabang bago ang business trip, pag-aaral sa ibang bansa o pagkain kasama ang mga dayuhang kaibigan.',
      sections: [
        { h: 'Korea: karaniwang nagbabayad ang nakatataas at punong-abala, pero nagbabago ito', p: [
          'Tinatawag na «hoesik» ang hapunan ng kompanya sa Korea. Ayon sa Korea JoongAng Daily, karaniwan pa rin na ang mas nakatataas o ang punong-abala ng pagtitipon (lalo na sa negosyo) ang nagbabayad para sa lahat.',
          'Samantala, mas lumalaganap ang paghahati ng kabataan. Iniulat ng Korea Times na may hilig ang Gen Z na bayaran lamang ang inorder nila, na maaaring magmukhang malamig sa mga mas matandang henerasyong sanay magpalitan sa pagbabayad.',
        ] },
        { h: 'China: ang punong-abala ang nagbabayad; ang paghahati ay para sa malapit na relasyon', p: [
          'Sa China, mabilis na nagbabayad ang nag-imbita (ang punong-abala) nang hindi tinitingnan ang halaga, na nagpapakita ng sinseridad. May mga paliwanag na nagsasabing maaaring ituring na mapagkuwenta ang paghahati (AA), maliban kung napakalapit ng magkaibigan.',
          'Sa magkakaibigan, karaniwan din ang magpalitan sa panlilibre. Sa mga lungsod tulad ng Beijing at Shanghai, naghahati ang kabataan, tinutulungan ng mga tampok na hatian sa mga payment app. Gayunman, malaki ang pagkakaiba ayon sa lungsod at henerasyon, kaya mas ligtas na huwag manlahat.',
        ] },
        { h: 'Germany: boluntaryo ang tip; karaniwan ang pag-round pataas', p: [
          'Sinasabi ng opisyal na impormasyong panturista ng Berlin na boluntaryo ang tip — kaugalian, hindi obligasyon. Karaniwang hindi nagdadagdag ng service charge sa bayarin ang mga restawran, kaya sa mga simpleng restawran at café, kaugalian ang pag-round pataas sa susunod na halaga.',
        ] },
        { h: 'US: idinadagdag ang tip sa presyo ng pagkain', p: [
          'Sa mga restawran sa Amerika, idinadagdag ang tip sa presyo ng pagkain. Sa maraming lugar, mapipili mo ang porsiyento ng tip sa screen ng pagbabayad. Maaaring kasama na sa bayarin ang «gratuity» o «service charge», kaya tingnan.',
          'Kapag naghahati, magpasya muna kung pantay ba ang paghahati ng tip o ayon sa kinain ng bawat isa.',
        ] },
        { h: 'Aming kuwenta: hapunang ¥48,000 para sa 8 tao, binayaran sa paraan ng 4 na bansa', p: [
          'Kung pantay na hatian tulad sa Japan, ¥6,000 bawat tao. Kung may 18% tip tulad sa restawran sa Amerika, ¥56,640 ang kabuuan, o ¥7,080 bawat tao; sa 20%, ¥7,200 bawat tao.',
          'Kung 2 nakatatanda ang magbabayad ng 1.5 bahagi, gaya ng madalas sa Korea, ¥8,000 sila at ¥5,400 ang 6 na iba. Kung kanya-kanyang order ang bayad, gaya ng karaniwan sa Germany, depende sa inorder. Ang parehong hapunan ay puwedeng magkaiba nang higit ¥1,000 bawat tao depende sa paraan ng pagbabayad.'
        ] },
        { h: 'Sa mga kaibigang dayuhan, magkasundo agad sa unang pangungusap', p: [
          'Sa mga taong iba ang kultura ng pagbabayad, mas simple kung magkakasundo pagkaupo pa lang. Madaling itanong ang "Shall we split it evenly?" o "Separate checks?".',
          'Sa mga bansang may tip, sabihin agad na "hatiin natin kasama ang tip" para hindi na magkuwenta ulit sa dulo.'
        ] },
      ],
      tips: [
        { h: 'Sa China, tumutulong ang mga app sa paghahati', p: 'May mga tampok na hatian ang mga payment app ng China. Ayon sa mga paliwanag, may tungkuling «AA» ang Alipay at may tungkuling hatian sa group chat ang WeChat. Binabawasan ng mga app ang sikolohikal na hadlang sa paghahati.' },
        { h: 'Kahit sa iisang bansa, magkakaiba ang mga henerasyon', p: 'Sa Korea, mas madalas maghati ang kabataan, ganoon din sa mga lungsod ng China. Huwag ipagpalagay na «ganito sa bansang ito»; pinakaligtas na itanong ang «hiwalay o magkasama?».' },
      ],
      faq: [
        { q: 'Bastos ba ang paghahati ng bayarin sa ibang bansa?', a: 'Depende sa bansa at sitwasyon. Sa China, maaaring iwasan ang paghahati sa taong hindi malapit. Kung nag-aalangan, itanong muna ang kaugalian doon.' },
        { q: 'Paano hinaharap ang tip kapag naghahati?', a: 'Puwede itong hatiin nang pantay o ayon sa kinain. Mas nagiging maayos ang pagbabayad kung napagpasyahan na ito nang maaga.' },
        { q: 'Paano naghahati ng bayarin sa Korea?', a: 'Malakas pa rin ang kaugaliang ang nakatatanda o ang nag-imbita ang nagbabayad, pero sinasabing lumalaganap ang hatian sa mga kabataan. Depende sa relasyon, kaya pinakaligtas ang magtanong.' },
      ],
      sources: ['Korea JoongAng Daily: «I’ll get it. My treat!»', 'Korea Times: Hinahati ng Gen Z ang eksaktong gastos', 'eChineseLearning: kailan nagbabayad ng «AA» (naghahati ng bayarin)', 'Berlin.de: tip', 'JAL Card: tip sa US (sa wikang Hapones)'],
    },
    {
      slug: 'going-dutch',
      title: 'Bakit tinatawag na «going Dutch» ang paghahati ng bayarin? Ang mito at ang alam',
      description: 'Ang pinagmulan ng «going Dutch». May patunay ba ang popular na kuwento tungkol sa insulto mula sa mga digmaang Ingles–Olandes? Ano ang sinasabi ng mga diksyunaryo at pinagmulan ng etimolohiya, sa simpleng paliwanag.',
      lead: 'Sa Ingles, «going Dutch» ang tawag sa paghahati ng bayarin. Bakit mga Olandes?',
      sections: [
        { h: 'Kahulugan: bawat isa ay nagbabayad ng sarili niyang bahagi', p: [
          'Ang ibig sabihin ng «Dutch treat» at «going Dutch» ay bawat isa ay nagbabayad ng sarili niyang bahagi sa halip na isang tao ang magbayad para sa lahat. Katumbas ito ng «warikan» sa wikang Hapones.',
        ] },
        { h: 'Ang popular na kuwento: ang mga digmaang Ingles–Olandes', p: [
          'Isang malawakang kuwento ang nagsasabing sa mga digmaan noong ika-17 siglo sa pagitan ng England at Netherlands, tinuya ng mga Ingles ang mga Olandes bilang kuripot, at doon nagmula ang pariralang ito. Ipinakilala rin ng Atlas Obscura, isang web magazine, ang posibilidad na ang tunggaliang iyon ang pinagmulan.',
        ] },
        { h: 'Pananaw ng mga diksyunaryo: walang nakitang patunay', p: [
          'Sinasabi ng Dictionary.com na wala itong nakitang patunay na sumusuporta sa kuwentong ito. Unang naitala ang «Dutch treat» sa isang pahayagan sa Missouri noong 1873, at ang pinakamalakas na pananaw ay pariralang Amerikano ito noong ika-19 na siglo. Naitala ang anyong pandiwa na «go Dutch» noong 1914.',
          'Ipinapaliwanag ng Dictionary.com na maaaring hindi ang mga taga-Netherlands ang tinutukoy ng «Dutch» dito, kundi ang «Pennsylvania Dutch» (mga imigrante na may lahing Aleman at Swiss). Isa pang pinagmulan ang nagpapaliwanag na ginamit ang «Dutch» sa kahulugang «Aleman». Kaya kahit kung sino ang tinutukoy ng «Dutch», magkakaiba ang opinyon.',
        ] },
        { h: 'Paalala sa paggamit', p: [
          'Kapag nakikipag-usap sa mga dayuhan, puwede mong sabihin ang «Let’s split the bill.» at hindi mo na kailangang isipin ang pinagmulan ng parirala.',
        ] },
        { h: 'Mga halimbawang mensahe sa paniningil sa Ingles', p: [
          '"It comes to 3,800 yen each. Please pay me by Friday. Cash or PayPay is fine." (Ganito ang bawat isa; bayaran ako bago mag-Biyernes, cash o PayPay.)',
          'Kung may diskwento ang mga tagapag-ayos, idagdag ang dahilan para walang hindi pagkakaintindihan: "The organizers pay a little less, so it is 4,300 yen for everyone else."'
        ] },
        { h: 'Paano sasabihin sa Ingles ang hatian na may antas?', p: [
          'Walang iisang salita para sa hatian kung saan iba-iba ang babayaran. Naiparating ng "split it unevenly" o "split it by ratio" ang ibig sabihin.',
          'Ang pagsabi kung ilang bahagi ang babayaran ng isang tao, tulad ng "The boss pays 1.5 shares.", ay malinaw at madaling sundan.'
        ] },
      ],
      tips: [
        { h: 'May iba pang pariralang Ingles para dito', p: 'Ang «Split the bill» at «Let’s split it» ay simpleng paghahati ng bayarin at naiintindihan ng lahat. Walang «Dutch» sa mga ito, kaya hindi mo kailangang mag-alala sa etimolohiya.' },
        { h: 'Mag-ingat sa mga kawili-wiling etimolohiya', p: 'Madaling kumalat ang mga kawili-wiling kuwento tungkol sa pinagmulan ng salita at madalas maging pangkalahatang paniniwala nang walang patunay. Gaya rito, kung minsan ay isinusulat ng mga editor ng diksyunaryo ang «walang patunay». Mas tumpak ang sabihing «sinasabing may teoryang…».' },
      ],
      faq: [
        { q: 'Insulto ba ang «Going Dutch»?', a: 'Ayon sa isa sa mga teorya ng pinagmulan, tinutuya raw ng parirala ang mga Olandes, kaya may ilang taong nag-iingat. Hindi alam ang tunay na pinagmulan, kaya ligtas na alternatibo ang «split the bill».' },
        { q: 'Mula kailan ito ginagamit?', a: 'Ang pinakamatandang halimbawa ng «Dutch treat» ay sinasabing mula sa isang pahayagang Amerikano noong 1873, at naitala ang «go Dutch» noong 1914.' },
        { q: 'Ano ang pinakakaraniwang Ingles para sa paghahati ng bayarin?', a: 'Ang "split the bill" ang pinakaginagamit. Naiintindihan din ang "go Dutch", pero may nakakaramdam na medyo luma na ito.' },
      ],
      sources: ['Dictionary.com: going Dutch', 'Atlas Obscura: The Warlike Origins of «Going Dutch»', 'World Wide Words: Going Dutch'],
    },
    {
      slug: 'warikan-rekishi',
      title: 'Kasaysayan at pinagmulan ng «warikan»: mula «kakushutsu» hanggang «warikan»',
      description: 'Gaano katanda ang salitang «warikan»? Sinusubaybayan namin ito sa pamamagitan ng mga taon ng unang paglitaw sa mga diksyunaryo: «kakushutsu» sa huling bahagi ng panahon ng Muromachi, «warimae» sa panahon ng Edo at «warikan» sa unang bahagi ng panahon ng Showa.',
      lead: 'Ang salitang «warikan» na ginagamit mo nang hindi iniisip ay ang pinakabagong anyo ng mga salitang umaabot hanggang sa panahon ng Muromachi (bago ang 1573).',
      sections: [
        { h: 'Huling bahagi ng panahon ng Muromachi: «kakushutsu»', p: [
          'Sa huling bahagi ng panahon ng Muromachi (ika-16 na siglo), tinatawag na «kakushutsu» ang pag-aambag ng bawat isa ng kaunting pera o gamit. Hindi ito nangangahulugang pantay na hatian; nagbibigay ang bawat isa ng kaya niya.',
        ] },
        { h: '1737: «warimae»', p: [
          'Ayon sa Nihon Kokugo Daijiten, ang pinakamatandang halimbawa ng «warimae», na nangangahulugang pantay na bahagi, ay noong 1737 — gitna ng panahon ng Edo. Ang «Warimae» ay ang bahaging itinakda sa bawat tao kapag nangongolekta o namamahagi ng pera.',
        ] },
        { h: '1867: «warimae kanjo»; 1925: «warikan»', p: [
          'Ang pinakamatandang halimbawa ng «warimae kanjo» ay sinasabing 1867 (huling mga taon ng panahon ng Edo). Ang pinaikling anyong «warikan» ay sinasabing 1925 (katapusan ng panahon ng Taisho). Ang pagsulat na «割り勘» ay sinasabing lumaganap sa unang bahagi ng panahon ng Showa.',
        ] },
        { h: 'Ang kasalukuyang «warikan» ay umaabot nang mga 100 taon', p: [
          'Masusubaybayan ang salitang «warikan» hanggang sa mga talaang humigit-kumulang 100 taon na ang edad. Gayunman, ang taon ng unang paglitaw sa diksyunaryo ay «ang pinakamatandang kumpirmadong halimbawa», hindi kinakailangang taon na nagsimulang gamitin ang salita. Maaaring nagamit ito nang mas maaga.',
        ] },
        { h: 'Binilang ang taon: gaano katagal bago umikli ang salita', p: [
          'Kung pagtatabihin ang pinakamaagang halimbawa sa mga diksyunaryo, 130 taon mula "warimae" (1737) hanggang "warimae kanjo" (1867), at 58 taon mula roon hanggang "warikan" (1925). Sa 2026, 101 taon na ang "warikan" sa mga tala.',
          'Makikita kung paano umiikli ang mahabang salita dahil sa paggamit. Ngayon, madalas din itong isulat sa katakana.'
        ] },
        { h: 'Iba pang salita para sa warikan at kailan gagamitin', p: [
          'Para sa pantay na hatian, "kinto-wari" o "atama-wari"; para sa sariling kinain lang, "jippi seisan" o "kakuji barai"; para sa magkakaibang halaga ayon sa papel, "keisha warikan". Iniiwas ng tamang salita ang hindi pagkakaintindihan.',
          'Sa mensahe ng paniningil, ang "warikan" lang ay kadalasang nauunawaang "pantay". Kung magkakaiba ang halaga, isulat agad na "hatian na may antas".'
        ] },
      ],
      tips: [
        { h: 'Hindi makumpirma ang teoryang galing ito sa «paghahati ng bayarin»', p: 'Madalas makita ang paliwanag na «galing ang warikan sa “paghahati ng bayarin”», pero sa saklaw na sinuri namin, wala kaming nakitang pahayag na direktang sumusuporta rito. Sinasabi ng mga diksyunaryo na pinaikling anyo ito ng «warimae kanjo».' },
        { h: 'Mula pa sa panahon ng Edo, may ilang salita para sa iisang ideya', p: 'Ang parehong kahulugan ay ipinahayag ng «kakushutsu», «warimae» at «warimae kanjo», na may kaunting pagbabago ayon sa panahon. Ang kasalukuyang hatian na may antas ay maituturing na bagong anyo na nagdaragdag ng pagkakaiba ng posisyon sa ideya ng pantay na hatian.' },
      ],
      faq: [
        { q: 'Kaugaliang Hapones lang ba ang paghahati ng bayarin?', a: 'Hindi. May «going Dutch» at «split the bill» sa Ingles. Gayunman, nag-iiba ang nagbabayad ayon sa bansa.' },
        { q: 'Ano ang ibig sabihin ng «kan» sa «warikan»?', a: 'Sinasabi ng mga diksyunaryo na pinaikling anyo ito ng «warimae kanjo», at ang «kan» ay itinuturing na mula sa «kanjo» (bayarin).' },
        { q: 'Anong ibang salita ang ibig sabihin ay warikan?', a: 'Karaniwan ang "kinto-wari", "atama-wari", "kakuji barai", "jippi seisan", at "keisha warikan". Ang pagpili ng salitang tugma sa paraan ay umiiwas sa kalituhan sa paniningil.' },
      ],
      sources: ['MoneyForward: pinagmulan ng salitang «warikan» (nagbibigay ng mga taon ng unang paglitaw mula sa Nihon Kokugo Daijiten; sa wikang Hapones)'],
    },
    {
      slug: 'nomanai-hito',
      title: 'Paano dapat magbayad ang mga hindi umiinom: pantay, mas kaunti o hiwalay na bayarin',
      description: 'Tatlong paraan ng pagbabayad ng mga hindi umiinom sa isang pagtitipon na may alak, kasama ang mga bentahe at disbentahe. Sa isang sarbey, mahigit 30% ang hindi nasiyahan sa paraan ng pagbabayad sa mga salu-salo sa kompanya.',
      lead: 'Patas ba kapag pareho ang binabayaran ng umiinom at hindi umiinom? Paksang madalas pahirapan ang mga tagapag-ayos.',
      sections: [
        { h: 'Tatlong paraan', p: [
          '(1) Pare-pareho ang bayad ng lahat. Pinakasimple, pero madalas hindi nasisiyahan ang mga hindi umiinom. (2) Bahagyang mas mababa ang bayad ng mga hindi umiinom. Karaniwan ang diskwentong ¥500–1,000. (3) Hiwalay na bayarin ang inumin. Patas dahil bawat isa ay nagbabayad ng ininom niya, pero mas maraming abala.',
        ] },
        { h: 'Halimbawa para sa (2)', p: [
          'Halimbawa: set na ¥5,000 na unlimited na inumin para sa 12 tao (9 ang umiinom, 3 ang hindi). Nakakakuha ng ¥1,000 na diskwento ang 3 hindi umiinom. Magkakasama silang nagbabayad nang ¥3,000 na mas kaunti, at hinahati ng 9 na umiinom ang pagkakaibang iyon. ¥3,000 ÷ 9 ≈ ¥333, kaya ¥5,333 ang binabayaran ng mga umiinom, na ¥5,400 kapag itinaas. ¥4,000 ang binabayaran ng mga hindi umiinom.',
          'Ang kabuuan ay ¥5,400 × 9 + ¥4,000 × 3 = ¥60,600, ibig sabihin ¥600 na higit sa gastos na ¥60,000.',
        ] },
        { h: 'Magpasya muna at isulat sa imbitasyon', p: [
          'Kung may magsabi pagkatapos ng salu-salo na «dapat mas malaki ang bayad ng mga umiinom», magkakaroon ng away. Kung may isang linya sa imbitasyon — «may ¥1,000 na diskwento ang mga hindi umiinom» — makapipili na ang mga kalahok.',
        ] },
        { h: 'Huwag pilitin ang sinuman na uminom', p: [
          'Maraming dahilan para hindi uminom: pangangatawan, pagmamaneho, kalusugan. Kahit hindi itanong ang dahilan, nakatutulong ang pag-aalok ng opsyong «mas mura» para makasali nang kumportable ang mga hindi umiinom.',
        ] },
        { h: 'Aming kuwenta: 30% diskwento o kalahating presyo para sa hindi umiinom', p: [
          'Sa hapunang ¥50,000 para sa 10, naka-round sa ¥100: kapag 1 ang hindi umiinom na may 30% diskwento, ¥5,200 ang umiinom at ¥3,600 siya. Kapag 2, ¥5,400 at ¥3,700; kapag 3, ¥5,600 at ¥3,900.',
          'Sa kalahating presyo, kapag 2 ang hindi umiinom, ¥5,600 ang umiinom at ¥2,800 sila; kapag 3, ¥5,900 at ¥2,900. Kung 3 o higit pa ang hindi umiinom, ang 30% diskwento sa halip na kalahati ay nagpapanatili sa dagdag ng umiinom sa mga ¥600 bawat isa.'
        ] },
        { h: 'Isang linya para sa mensahe', p: [
          '"Ang hindi umiinom ay ¥3,600 (ibinawas na ang bahagi ng unlimited drinks)." Kapag sabay na isinulat ang halaga at dahilan, wala nang kailangang magbukas ng usapan.',
          'May kanya-kanyang dahilan ang bawat isa sa hindi pag-inom. Ang simpleng "hindi umiinom" ay nagpapahintulot pumili nang walang paliwanag.'
        ] },
      ],
      tips: [
        { h: 'Mahigit 30% ang hindi nasiyahan sa pagbabayad sa mga inuman', p: 'Sa sarbey ng pring noong 2018, mahigit 30% ng mga tao ang hindi nasiyahan sa paraan ng pagbabayad sa mga salu-salo sa kompanya, at iniulat ang mga problema tulad ng mga umalis nang hindi nagbabayad.' },
        { h: 'Naririnig pa rin ang reklamo tungkol sa «pantay na bayad kahit hindi umiinom»', p: 'Ipinakita rin ng isang artikulo ng Mynavi News noong 2026 ang reklamo na pareho ang binabayaran ng hindi umiinom at ng umiinom, at ang mga tinig na hindi ito matanggap bilang «pagpapatuloy ng trabaho» (hindi makumpirma ang porsiyento mula sa artikulo). Sa mga handaan sa China, ipinapaalala ring hindi patas ang pantay na hatian dahil sa dami ng alak at sigarilyo. Pag-aalalang tumatawid sa mga hangganan ito.' },
      ],
      faq: [
        { q: 'Paano pakikitunguhan ang mga umiinom lang ng inuming walang alak?', a: 'Sa mga set na unlimited na inumin, may mga halimbawang bahagyang mas mababa ang bayad ng umiinom lang ng walang alak. Itinatakda ng tagapag-ayos ang pagkakaiba at isinusulat sa imbitasyon.' },
        { q: 'Paano kung ang tagapag-ayos ang pinakamarami ang inumin?', a: 'Ihiwalay ang pagturing sa diskwento ng tagapag-ayos mula sa pagkakaiba sa dami ng ininom. Mas madaling tanggapin kung isusulat ang dalawa sa imbitasyon.' },
        { q: 'Pareho ba ang bayad ng hindi umiinom sa unlimited drinks?', a: 'Maraming kainan ang naniningil ng package sa buong grupo, kaya madalas pareho. Kung hindi ka komportable, puwedeng sagutin ng iba nang kaunti-kaunti ang bahagi ng hindi umiinom.' },
      ],
      sources: ['Mynavi News (Nobyembre 7, 2026; sa wikang Hapones)', 'pring: sarbey tungkol sa pagbabayad sa mga salu-salo sa kompanya (2018; sa wikang Hapones)', 'eChineseLearning: kailan nagbabayad ng «AA» (naghahati ng bayarin)'],
    },
    {
      slug: 'jun-arukoru',
      title: 'Pagbilang ng inumin bilang «purong alak»: ang 500 ml na beer ay humigit-kumulang 20 g, e ang isang lata ng chuhai?',
      description: 'Hindi laging pareho ang isang inumin. Binibilang ng Ministry of Health, Labour and Welfare ng Japan ang alak sa gramo ng purong alak. Tingnan ang pormula at mga halimbawa para sa beer, chuhai at sake.',
      lead: 'Hindi baso ang ginagamit ng pamahalaan sa pagbilang ng inumin, kundi gramo ng purong alak. Narito ang kuwentang hindi gaanong alam.',
      sections: [
        { h: 'Ano ang «purong alak»?', p: [
          'Sinasabi ng gabay ng Ministry of Health, Labour and Welfare tungkol sa pag-inom nang may pagsasaalang-alang sa kalusugan na mahalagang pansinin ang dami ng purong alak sa inumin at magtakda ng sariling limitasyon.',
          'Ang pormula ay: dami (ml) × porsiyento ng alak (%) ÷ 100 × 0.8. Ang 0.8 ay ang densidad ng alak.',
        ] },
        { h: 'Magkuwenta tayo', p: [
          'Ang 500 ml na beer na 5% ay 500 × 5 ÷ 100 × 0.8 = 20 g. Ibinibigay ng gabay ang parehong halaga bilang halimbawa.',
          'Gamit ang parehong pormula, ang lata ng chuhai na 350 ml at 7% ay humigit-kumulang 19.6 g, ang lata na 500 ml at 7% ay 28 g, at ang isang go (180 ml) ng sake na 15% ay humigit-kumulang 21.6 g. Mga halagang kinuwenta gamit ang pormula ang mga ito; nag-iiba ang porsiyento ayon sa produkto, kaya tingnan ang label.',
        ] },
        { h: 'Ang gabay ng ministeryo', p: [
          'Sinasabi ng gabay na ang karaniwang arawang dami ng purong alak na 40 g o higit pa para sa mga lalaki, o 20 g o higit pa para sa mga babae, ay nagpapataas ng panganib ng mga sakit na may kaugnayan sa pamumuhay.',
          'Hindi ito guhit na «hanggang dito ay ligtas» at hindi nagpapakita ng personal na pagtitiis. Nag-iiba ang epekto ayon sa edad, kasarian at pangangatawan.',
        ] },
        { h: 'Ang dapat tandaan ng mga tagapag-ayos', p: [
          'Hinihiling ng pambansang batayang plano ng Japan na huwag pilitin uminom ang mga taong hindi karaniwang umiinom.',
          'Maaaring mangyari ang panliligalig na may kaugnayan sa alak kahit walang masamang balak, at ang pamimilit na uminom ay nagdulot ng matinding pagkalason sa alak at maging ng pagkamatay. Nagpapagaan ng loob ng mga hindi umiinom ang pagtatanong muna tungkol sa mga inuming walang alak, at bahagi iyon ng tungkulin ng tagapag-ayos.',
        ] },
        { h: 'Mabilis na talaan: ilang gramo sa isang inumin?', p: [
          'Gamit ang ipinagpalagay na dami at lakas at ang pormulang "ml × lakas × 0.8": katamtamang draft beer (350 ml, 5%) ay 14.0 g, highball o lemon sour (350 ml, 7%) ay 19.6 g, isang go ng sake (180 ml, 15%) ay 21.6 g, isang baso ng alak (120 ml, 12%) ay 11.5 g.',
          'Iba-iba ang dami at lakas sa bawat lugar, kaya tantiya lang ito. Pero makikita na agad ang 1.4 na beses na pagkakaiba ng beer at sour.'
        ] },
        { h: 'Sa ikailang baso aabot sa 20 g?', p: [
          'Kung 20 g ang hangganan, mga 1.4 na katamtamang beer, halos 1 highball o sour, at sa sake ay lampas na sa iisang go lang.',
          'Tatlo o apat na inumin sa 2 oras na unlimited drinks ay mga 40 g, anuman ang inumin. Makakatulong kung gagawing madali ng tagapag-ayos ang pag-order ng inuming walang alkohol.'
        ] },
      ],
      tips: [
        { h: 'Ang «isang inumin» ay maaaring maglaman ng 1.4 beses na higit', p: 'Sa parehong 500 ml, ang beer na 5% ay 20 g at ang chuhai na 7% ay 28 g. Dahil 28 ÷ 20 = 1.4, 1.4 beses na mas marami ang alak. Sa salu-salong unlimited na inumin, nakatutulong ang pagtingin sa porsiyento sa halip na bilang ng baso para hindi lumampas.' },
        { h: 'May kaugnayan sa timbang ang «0.8»', p: 'Ang 0.8 sa pormula ay ang densidad ng alak (ang timbang nito kumpara sa tubig na magkasindami). Sinusukat ng gramo ang timbang ng alak, na ibang bilang kaysa sa mililitrong iniinom mo.' },
      ],
      faq: [
        { q: 'Paano kuwentahin ang purong alak?', a: 'Dami (ml) × porsiyento (%) ÷ 100 × 0.8. Halimbawa, ang 500 ml na beer na 5% ay 20 g.' },
        { q: 'Ligtas bang dami ang 40 g para sa mga lalaki at 20 g para sa mga babae?', a: 'Hindi. Mga arawang karaniwan ang mga ito na kapag naabot o nalampasan, sinasabing tumataas ang panganib ng mga sakit na may kaugnayan sa pamumuhay. Hindi ito ligtas na dami at hindi personal na pagtitiis.' },
        { q: 'Ano ang gagawin kung may hindi umiinom sa salu-salo?', a: 'Huwag siyang pilitin uminom at maghanda ng mga inuming walang alak. Nag-iiba ang epekto ayon sa pangangatawan, kaya huwag pilitin ang sinuman.' },
        { q: 'Gaano karaming purong alkohol sa isang highball?', a: 'Sa 350 ml at 7%, mga 19.6 g. Nag-iiba ito ayon sa laki ng baso at lakas, kaya ituring na tantiya.' },
      ],
      sources: ['Ministry of Health, Labour and Welfare: gabay sa pag-inom nang may pagsasaalang-alang sa kalusugan (sa wikang Hapones)'],
    },
    {
      slug: 'kousei-haibun',
      title: 'Paano hatiin ang hindi nahahati nang eksakto: ang pamamaraang D’Hondt ng halalan para sa mga premyo',
      description: 'Halos hindi kailanman eksakto ang paghahati ng mga premyo o pera ayon sa laki ng grupo. Sinubukan namin ang pamamaraang D’Hondt at ang pinakamalaking natira na ginagamit sa paghahati ng mga upuan sa halalan.',
      lead: 'Gusto mong ipamahagi ang 10 premyo ng bingo sa tatlong departamentong magkakaiba ang laki. Maaaring makatulong ang paraan ng paghahati ng mga upuan sa halalan.',
      sections: [
        { h: 'May problemang «hindi nahahati nang eksakto» rin ang halalan', p: [
          'Sa proporsyonal na representasyon, ibinibigay ang mga upuan ayon sa boto, pero halos hindi kailanman eksakto ang mga numero. Kaya gumagamit ng takdang paraan ng kuwenta.',
          'Ginagamit ng House of Representatives at House of Councillors ng Japan ang pamamaraang D’Hondt para sa mga proporsyonal na upuan.',
        ] },
        { h: 'Paano gumagana ang D’Hondt', p: [
          'Hatiin ang bilang ng bawat grupo sa 1, 2, 3 at iba pa, at ibigay ang mga upuan sa pinakamalalaking resulta (quotient) hanggang maubos.',
          'Sa isang halimbawa ng halalan, ang paghahati ng 6 na upuan sa apat na partidong may 10,000, 4,500, 3,000 at 1,000 boto ay nagbibigay ng 4, 1, 1 at 0 upuan.',
        ] },
        { h: 'Pamamahagi ng 10 premyo', p: [
          'Ipagpalagay na may 12 tao ang departamentong A, 7 ang B at 3 ang C (kabuuang 22), at may 10 premyo. Sa D’Hondt, 6 ang makukuha ng A, 3 ang B at 1 ang C.',
          'Sa pamamaraan ng pinakamalaking natira, hinahati sa bilang ng tao bawat premyo (22 ÷ 10 = 2.2), ipinamamahagi ang buong bilang, at ibinibigay ang natitira sa pinakamalalaking natira. Sa halimbawang ito, 6 din para sa A, 3 para sa B at 1 para sa C ang lumalabas.',
        ] },
        { h: 'Maaaring baguhin ng pamamaraan ang resulta', p: [
          'Kilala ang pamamaraan ng pinakamalaking natira sa kakaibang epekto: ang pagpapataas ng kabuuan ay maaaring magpababa sa bahagi ng isang grupo (ang «Alabama paradox»).',
          'Magpasya at ianunsyo ang pamamaraan bago mamahagi, at walang pagtatalo pagkatapos.',
        ] },
        { h: 'Aming kuwenta: 5 premyo para sa mga koponang may 6, 3, at 1', p: [
          'Sa paraang D’Hondt, 4 ang koponang may 6, 1 ang may 3, at 0 ang may 1. Sa paraang pinakamalaking natira, 3, 2, at 0. Sa parehong bilang ng tao, nagbabago ang bahagi ng gitnang koponan ayon sa paraan.',
          'Bahagyang pinapaboran ng D’Hondt ang malalaking koponan. Kapag napagkasunduan muna ang paraan, mas kaunti ang reklamo sa resulta.'
        ] },
        { h: 'Aming kuwenta: paghahati ng sobrang ¥900 sa 3 departamento', p: [
          'Para sa mga departamentong may 12, 7, at 3 tao, hinati namin ang siyam na barya na ¥100 ayon sa bilang ng tao. Parehong ¥500, ¥300, at ¥100 ang resulta ng D’Hondt at pinakamalaking natira.',
          'Mas nakakakumbinsi sa maliliit na departamento ang ganitong proporsyonal na hatian kaysa sa malabong "ang sobra ay para sa second round ng malaking koponan".'
        ] },
      ],
      tips: [
        { h: 'Ipinangalan ang D’Hondt sa isang Belgian na iskolar', p: 'Ipinangalan ang pamamaraan sa Belgian na abogadong si Victor D’Hondt. Sinasabing iminungkahi niya ito noong 1899 at ginamit ito sa sumunod na taon sa halalan ng mababang kapulungan ng Belgium.' },
        { h: 'Magagamit din ito para sa natirang pera', p: 'Kapag naghahati ang ilang tagapag-ayos ng sobra mula sa pag-round pataas sa ¥100, gumagana ang parehong ideya. Ituring na «boto» ang bahagi ng pasanin ng bawat tao, at magkakaroon ka ng makatwirang paraan ng paghahati.' },
      ],
      faq: [
        { q: 'Ano ang pamamaraang D’Hondt?', a: 'Hinahati ang bilang ng bawat grupo sa 1, 2, 3 … at ibinibigay sa pinakamalalaking resulta. Ginagamit ito sa mga proporsyonal na halalan sa Japan.' },
        { q: 'Paano ito naiiba sa pamamaraan ng pinakamalaking natira?', a: 'Ang pamamaraan ng pinakamalaking natira ay naghahati sa karaniwang quota, namamahagi ng buong bilang, at nagbibigay ng natitira sa pinakamalalaking natira. Maaaring pareho o magkaiba ang mga resulta.' },
        { q: 'Ano ang gagawin kapag hindi pantay ang hatian?', a: 'Karaniwang nira-round sa ¥100 o iba pa at pinagpapasyahan kung saan gagamitin ang sobra. Kung hahatiin ito sa ilang grupo, puwede ang D’Hondt at mga katulad na paraan.' },
      ],
      sources: ['Komisyon sa Halalan ng Prepektura ng Shimane: paghahati ng upuan sa pamamaraang D’Hondt (sa wikang Hapones)', 'Seijiyama: ang pamamaraang D’Hondt para sa mga proporsyonal na upuan (sa wikang Hapones)', 'All About: paano hinahati ang mga proporsyonal na upuan (sa wikang Hapones)'],
    },
    {
      slug: 'kaihi-takasugi',
      title: 'Paano suriin kung masyadong mataas ang singil mo: mga multiple ng batayang presyo, mga numero ng sarbey at ano ang isusulat sa imbitasyon',
      description: 'Isang paraan para suriin kung masyadong mataas ang singil sa pamamagitan ng pagtatanong ng «ilang beses ng batayang presyo?», may mga halimbawang kuwenta. Kasama ang sarbey tungkol sa mga salu-salo sa kompanya at ang dapat isulat sa imbitasyon mo.',
      lead: 'Kapag nagdagdag ng sobra o diskwento ang tagapag-ayos, bahagyang tumataas ang halagang binabayaran ng iba. Narito ang paraan para suriin gamit ang mga numero kung sumobra na.',
      sections: [
        { h: 'Husgahan ang «masyadong mataas» sa ratio nito sa batayang presyo', p: [
          'Dito, tinatawag na «batayang presyo» ang kabuuang gastos na hinati sa kabuuang bilang ng tao. Kapag tiningnan kung ilang beses ng batayang presyo ang binabayaran ng bawat bisita, kita agad ang laki ng dagdag.',
          'Nagpapakita ang Kanji Warikan ng paalala kapag umabot sa 1.2 o higit pa ang multiple na ito. Gabay itong itinakda namin mismo, hindi pamantayang legal o batay sa sarbey.',
        ] },
        { h: 'Halimbawa: ¥30,000, 10 tao, na nagbabagong sobra', p: [
          'Para sa ¥30,000 at 10 tao (1 tagapag-ayos), ang batayang presyo ay ¥30,000 ÷ 10 = ¥3,000. Kung hindi nagbabayad ang tagapag-ayos at ang sobra ay ¥0, ¥3,000 o ¥6,000, ¥3,400, ¥3,700 o ¥4,000 ang binabayaran ng bawat bisita (itinaas sa ¥100).',
          'Ang mga multiple ay 3,400 ÷ 3,000 ≈ 1.13, 3,700 ÷ 3,000 ≈ 1.23 at 4,000 ÷ 3,000 ≈ 1.33. Kahit zero ang sobra, itinataas ng hindi pagbabayad ng tagapag-ayos ang halaga ng iba sa humigit-kumulang 1.13 beses.',
        ] },
        { h: 'Nakatutulong din ang mga numero ng sarbey', p: [
          'Sa sarbey ng pring noong 2018, ang karaniwang «gustong» singil para sa salu-salo sa kompanya ay ¥2,636 para sa mga karaniwang empleyado at ¥16,186 para sa mga puno ng departamento pataas. Ipinakita rin ng sarbey ang malaking agwat sa aktuwal na binabayaran ng mga tao.',
          'Iniulat din na mahigit 30% ang hindi nasiyahan sa paraan ng pagbabayad sa mga salu-salo sa kompanya. Gayunman, humigit-kumulang walong taon na ang sarbey na ito at nakadepende sa uri ng okasyon. Hindi nito ipinapakita ang karaniwang presyo ngayon, kaya ituring itong isa lang sa maraming sanggunian.',
        ] },
        { h: 'Isulat ang detalye sa imbitasyon', p: [
          'Kapag halaga lang ang narinig, mukhang mahal. Ang pagdaragdag ng isang linya tungkol sa diskwento ng tagapag-ayos o kung para saan gagamitin ang sobra ay nagpapataas ng tsansang tanggapin ito.',
          'Awtomatikong isinusulat ng «mensahe para sa mga kalahok» sa Kanji Warikan (bersyong Hapones) ang diskwento ng tagapag-ayos, ang yunit ng pag-round at kung gaano kalaki ang nakolekta kaysa sa gastos.',
        ] },
        { h: 'Aming kuwenta: ang pinakamalaking kita na hindi lalampas sa 1.2×', p: [
          'Sa 1 tagapag-ayos at walang diskwento, hinanap namin ang pinakamalaking kita na hindi nagpapabayad sa iba nang higit sa 1.2 beses ng batayang halaga: ¥6,000 sa ¥30,000 at 10 tao, ¥4,000 sa ¥20,000 at 5, ¥10,000 sa ¥50,000 at 10, at ¥20,000 sa ¥100,000 at 20.',
          'Sa bawat isa, eksaktong 20% ng gastos. Ang "kita ng tagapag-ayos hanggang 20% ng gastos" ay madaling panuntunan sa pagtakda ng bayad.'
        ] },
        { h: 'Paano isulat para walang magsabing "sobra ang kinuha mo"', p: [
          'Idagdag ang detalye sa panaklong: "Bayad ¥3,300 (kainan ¥30,000 + ¥3,000 para sa pagod ng tagapag-ayos, hinati sa 10)".',
          'Mas komportable para sa lahat ang sabihin ito agad kaysa matuklasan ang sobra pagkatapos.'
        ] },
      ],
      tips: [
        { h: 'Mas mabigat ang parehong sobra kapag kaunti ang tao', p: 'Ang sobrang ¥3,000 na hinati sa 9 na bisita ay humigit-kumulang ¥333 bawat tao, pero ¥750 kapag hinati sa 4. Sa maliliit na okasyon, mas malaking multiple ang ibinibigay ng parehong sobra; kaya tingnan muna ang multiple.' },
        { h: 'Ang multiple ay hudyat ng «mag-ingat», hindi pagbabawal', p: 'Ang paglampas sa 1.2 beses ay hindi nangangahulugang hindi puwede. Kung naipaliwanag mo na ang dahilan nang maaga at pumayag ang lahat, ayos lang. Ang mahalaga ay ang magpaliwanag bago mangolekta.' },
      ],
      faq: [
        { q: 'Hanggang anong multiple ang katanggap-tanggap?', a: 'Walang takdang pamantayan. Nagpapakita ang Kanji Warikan ng paalala mula 1.2, pero gabay lamang iyon. Ang mahalaga ay ipaliwanag ang dahilan nang maaga.' },
        { q: 'Ano ang batayang presyo?', a: 'Ang kabuuang gastos na hinati sa kabuuang bilang ng tao. Itinataas ito ng Kanji Warikan sa yunit tulad ng ¥100 at ginagamit iyon sa pagkuwenta ng multiple.' },
        { q: 'Gaano karaming sobra ang normal?', a: 'Walang takdang halaga. Kuwentahin muna gamit ang sobrang ¥0, saka tingnan kung ilang beses ng batayang presyo ang dagdag.' },
        { q: 'Magkano ang puwedeng kunin ng tagapag-ayos para sa kanyang pagod?', a: 'Walang tuntunin. Sa kuwenta ng site na ito, para hindi lumampas ang iba sa 1.2 beses ng batayang halaga, 20% ng gastos ang pinakamataas na kita.' },
      ],
      sources: ['Ulat ng sarbey tungkol sa mga inuman sa kompanya (pring, 2018, sa pamamagitan ng @Press; sa wikang Hapones)'],
    },
  ],
};

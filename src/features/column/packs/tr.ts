import type { LangPack } from '../types';
import { demoNums } from './util';

const n = demoNums('tr');

/** Türkçe. İçerik, alıntılanan kaynakların söylediğiyle sınırlıdır; örnekler yen (¥) ile hesaplanır ve ¥100’e yukarı yuvarlanır. */
export const PACK: LangPack = {
  ui: {
    brand: 'Kanji Warikan', crumbHome: 'Kanji Warikan', crumbCol: 'Yazılar', crumbLabel: 'Sayfa yolu',
    tips: 'Bilmekte fayda var', faq: 'Sık sorulan sorular', src: 'Kaynaklar', more: 'İlgili yazılar', use: 'Hesap makinesini aç', all: 'Tüm yazılar', read: 'Yazıyı oku',
    checked: (d) => `${d} tarihinde kontrol edildi. Rakamlar ve kurallar değişebilir. Vergi veya hukuk konularında ayrıca bir uzmana ya da resmî bir kaynağa danışın. Grafikler bu sayfa için hazırlanmıştır.`,
    idxTitle: 'Etkinlik düzenleyenler için rehber', idxDesc: 'Düzenleyenler için rehber: kademeli hesap bölüşümü, üstler için çarpanlar, farklı ülkelerde nasıl ödendiği, «going Dutch» deyiminin kökeni ve daha fazlası. Kaynaklarıyla birlikte.',
    idxLead: 'Kaynaklar her yazının sonunda yer alır. Bunlar örnektir, kural değildir: grubunuzla birlikte karar verin. Site Japonya’da doğduğu için örnekler Japon yeni (¥) ile hesaplanır.',
    faqTitle: 'Sık sorulan sorular: hesabı bölmek ve para toplamak', faqDesc: 'Hesabı bölme, para toplama ve yuvarlama hakkında sık sorulan soruların yanıtları ve Kanji Warikan’ın nasıl kullanılacağı. Her yazıda kaynaklar var.',
    faqLead: 'Düzenleyenlerin hesabı bölme ve para toplama hakkında sık sorduğu sorular. Ayrıntılar her yazıdadır.', faqTool: 'Bu araç hakkında', faqBy: 'Her yazıdan sorular',
    related: 'İlgili', footer: 'Yazılar ve sık sorulan sorular',
  },
  toolFaq: [
    { q: 'Kanji Warikan ücretsiz mi?', a: 'Evet, ücretsizdir.' },
    { q: 'Ne hesaplayabilir?', a: 'Herkesin farklı bir tutar ödediği kademeli hesap bölüşümünü hesaplar. Düzenleyen için indirimi ve seçtiğiniz birime yukarı yuvarlamayı destekler.' },
    { q: 'Sonucu olduğu gibi kullanabilir miyim?', a: 'Bu yalnızca bir bölüşüm örneğidir. İndirim ve artan para konusunda grupla anlaşın.' },
  ],
  links: [['keisha-warikan', 'Hesap kademeli nasıl bölünür'], ['kanji-shukin-tips', 'Para toplamak için beş ipucu'], ['kaihi-takasugi', 'Payın çok yüksek olup olmadığını kontrol etme'], ['sekai-warikan', 'Dünyada nasıl ödenir']],
  dict: {
    warnMore: 'Payın çok yüksek olup olmadığını kontrol etme',
    nav: { guide: 'Nasıl kullanılır', calc: 'Nasıl hesaplanır' },
    guidePage: {
      title: 'Nasıl kullanılır | Kanji Warikan', description: 'Düzenleyenler için hesap makinesinin adım adım rehberi, gerçek ekranda anlatılır.',
      h1: 'Nasıl kullanılır', lead: 'Kırmızı çerçeve, her adımın nereye uygulandığını gösterir. Herhangi bir bölgeye dokunun ya da hepsini görmek için «İleri»ye basın.',
      pins: ['Toplam gideri girin. «Yuvarlama birimi» tutarların hangi birime yuvarlanacağını belirler.', '+ ve − ile toplam kişi sayısını (düzenleyenler dahil) ve düzenleyen sayısını ayarlayın.', 'Düzenleyenlerin istediği fazlayı seçin: düzenleyen başına ya da tüm düzenleyenler için toplam.', 'Düzenleyen indirimini seçin: %30, yarısı, ücretsiz ya da istediğiniz bir yüzde. Kaldırmak için tekrar dokunun.', 'Sonucu görmek için «Hesapla»ya basın.', 'Konukların ve düzenleyenlerin ne ödediğini, toplanan tutarı ve fazlayı görürsünüz. Yüksek tutarlarda küçük bir uyarı çıkar.'],
      tryIt: 'Hesap makinesini aç', done: '✓ Adımların hepsi bu kadar', nav: ['Adım ', '◀ Geri', 'İleri ▶'],
    },
    calcPage: {
      title: 'Nasıl hesaplanır | Kanji Warikan', description: 'Kanji Warikan’ın herkesin payını nasıl belirlediği, grafikler ve bir örnekle.',
      h1: 'Nasıl hesaplanır', lead: 'Gereken parayı yine de toplayan, konuk başına en küçük tutarı arıyoruz.',
      stepsH: 'Dört adım',
      steps: ['Gereken tutarı belirle\ngider + istenen fazla', 'Konuk tutarını artır\nher seferinde bir yuvarlama birimi', 'Düzenleyen tutarını bul\nkonuk tutarı × (1 − indirim)\naşağı yuvarlanır', 'Yeterince toplanan\nilk konuk tutarını al'],
      legend: { cost: 'Gider', profit: 'Fazla', guest: 'Konuk tutarı', org: 'Düzenleyen tutarı' },
      exH: 'Örnek', exIntro: `Gider ${n.E}, 10 kişi (1 düzenleyen), düzenleyen ödemiyor, fazla ${n.P}`,
      barCaption: 'Toplanan = gider + fazla',
      exRows: [`Gereken: ${n.E} + ${n.P} = ${n.need}`, `9 konuk × ${n.prev} = ${n.prevSum} → yetmez`, `9 konuk × ${n.g} = ${n.gSum} → yeter!`, `Düzenleyen ${n.f(0)} öder. Fazla = ${n.gSum} − ${n.E} = ${n.profit}`],
      noteH: 'Bilmekte fayda var', notes: ['Masrafı karşılamak için para asla eksik kalmaz.', 'Tutarlar seçilen birime yuvarlandığı için fazla, girdiğinizden biraz yüksek çıkabilir.'],
    },
  },
  fig: {
    keisha: ['10 kişilik sütun grafiği: 2 düzenleyen kişi başı ¥1.700, diğer 8 kişi kişi başı ¥3.400 öder.', '10 kişi için ¥30.000, 2 düzenleyen yarı fiyatına (¥100’e yukarı yuvarlanmış).', 'Kişi başı tutar (¥30.000 / 10 kişi)', 'Dzn.', '2 düzenleyen = yarısı / diğer 8 = eşit'],
    shukin: ['¥10.000’i 3 kişiye bölmek: aşağı yuvarlanınca ¥3.333 (¥1 eksik); yukarı yuvarlanınca ¥3.334 (¥2 fazla).', '¥10.000 ÷ 3 = ¥3.333,33… Artanla ne yapılacağına önceden karar verin.', '¥10.000 ÷ 3 kişi: artan', 'Aşağı yuvarla', '¥3.333 × 3', '= ¥9.999 (¥1 eksik)', '→ düzenleyen ¥1 ekler', 'Yukarı yuvarla', '¥3.334 × 3', '= ¥10.002 (¥2 fazla)', '→ sakla / gelecek sefere'],
    joshi: ['Şirket yemeklerinin nasıl ödendiğine dair anket: eşit bölüşüm %37, şirket gideri %27, büyük olan öder %21.', 'Şirket yemeği nasıl ödenir (Basement Ups anketi; yazıda tarih verilmemiş).', 'Şirket yemeği nasıl ödenir?', 'Eşit bölüşüm', 'Şirket gideri', 'Büyük olan öder'],
    world: ['Dört ülkenin hesabı ele alışı. Kore: genellikle kıdemli olan öder. Çin: ev sahibi öder. Almanya: bahşiş isteğe bağlıdır, yukarı yuvarlamak yaygındır. ABD: bahşiş eklenir.', 'Ülkeye, kuşağa ve duruma göre değişir. Bunlar yalnızca eğilimlerdir.', 'Kore', 'Kıdemliler / ev sahibi öder', 'Gençler daha sık bölüşür', 'Çin', 'Genellikle ev sahibi öder', 'Bölüşme: yakın arkadaşlar arasında', 'Almanya', 'Bahşiş isteğe bağlı', 'Yukarı yuvarlamak yaygın', 'ABD', 'Bahşiş hesaba eklenir', 'Zaten dahil mi diye bakın'],
    dutch: ['İki kuramın karşılaştırması. İngiliz–Hollanda savaşlarından kalma bir hakaret kuramı için kanıt bulunamadı; 19. yüzyıl Amerikan argosundan gelmesi daha olası kabul edilir.', '«Dutch treat» ilk kez 1873’te, «go Dutch» ise 1914’te kayda geçmiştir.', 'Yaygın hikâye', 'Şundan gelen hakaret:', 'İngiliz–Hollanda savaşları', '→ kanıt bulunamadı', 'Daha olası görüş', '19. yy Amerikan argosu', 'İlk kez 1873 tarihli bir gazetede', '→ «Dutch»ın anlamı tartışmalı'],
    history: ['Zaman çizelgesi: Muromachi döneminin sonlarında «kakushutsu», 1737’de «warimae», 1867’de «warimae kanjo», 1925’te «warikan».', 'Bu yıllar büyük bir Japonca sözlükte doğrulanan en eski örneklerdir; kelimenin kullanımının başladığı zaman olmayabilir.', '16. yy', 'kakushutsu', '1737', 'warimae', '1867', 'warimae kanjo', '1925', 'warikan', '«Warikan», «warimae kanjo»nun kısaltmasıdır'],
    nomanai: ['Üç yol: herkes eşit öder, içmeyenler biraz daha az öder ya da içecekler ayrı hesaplanır.', 'Tek bir doğru yanıt yoktur. Önceden karar verip davete yazın.', 'Herkes için eşit', 'Basit', 'ama şikâyet olabilir', 'İçmeyenler için daha ucuz', '¥500–1.000 indirim', 'Önceden duyurun', 'İçecekler ayrı', 'Herkes içtiğini öder', 'Daha zahmetli'],
    alcohol: ['Saf alkol örnekleri: %5’lik 500 ml bira 20 g, %7’lik 350 ml chuhai 19,6 g, %7’lik 500 ml chuhai 28 g ve %15’lik bir go (180 ml) sake 21,6 g eder.', 'Formül: hacim (ml) × alkol oranı ÷ 100 × 0,8. Oran ürüne göre değişir.', 'Yaygın içeceklerde saf alkol', 'Bira %5 500 ml', 'Chuhai kutusu %7 350 ml', 'Chuhai kutusu %7 500 ml', 'Sake %15 1 go (180 ml)'],
  },
  extra: {
    'keisha-warikan#1': ['Kademeli bölüşümün dört adımı.', 'Adımlar hep aynıdır. Kişi sayısı değişirse sırayla yeniden uygulayın.', 'Nasıl hesaplanır', 'Toplam gideri belirle', 'Düzenleyen indirimini belirle', 'Eksiği diğerlerine dağıt', 'Bozuk para azalsın diye ¥100’e yukarı yuvarla'],
    'keisha-warikan#2': ['Hesap örneği: ¥30.000, 10 kişi, 2 düzenleyen yarı fiyatına.', 'Diğer 8 kişi ¥3.400, düzenleyenler ¥1.700 öder. ¥600 fazla toplanır.', 'Hesap örneği (¥30.000, 10 kişi)', 'Temel: ¥30.000 ÷ 10 = ¥3.000', 'Yarı fiyatlı düzenleyenler: ¥1.500 × 2 = ¥3.000', 'Kalan: ¥30.000 − ¥3.000 = ¥27.000', '¥27.000 ÷ 8 = ¥3.375 → ¥3.400', 'Toplam: 3.400×8 + 1.700×2 = ¥30.600'],
    'kanji-shukin-tips#1': ['¥10.000’i üçe bölerken artanı ele alma yollarının karşılaştırması.', 'Aynı ¥10.000, her kuralda farklı bir eksik ya da fazla bırakır.', '¥10.000’i üç kişiye bölmek', '¥10.000 ÷ 3 = ¥3.333,33…', 'Aşağı: ¥3.333 × 3 = ¥9.999 (¥1 eksik)', 'Yukarı: ¥3.334 × 3 = ¥10.002 (¥2 fazla)', '¥100’e: ¥3.400 × 3 = ¥10.200 (¥200 fazla)'],
    'kanji-shukin-tips#2': ['Herkes için peşin ödemenizi gerektirmeyen bir toplama akışı.', 'Önce tutarı duyurun ve her şeyi kaydedin ki sonradan sorun çıkmasın.', 'Herkes için peşin ödemeyen bir akış', 'Rezervasyonda ayrı ödeme yapılıp yapılamayacağını sorun', 'Tutarı ve ödeme yöntemini önceden duyurun', 'Etkinlik günü ya da öncesinde toplayın', 'Kimin ne kadar ödediğini kaydedin'],
    'joshi-futan#1': ['Şirket yemeklerinin nasıl ödendiğine dair anket: eşit bölüşüm %37, şirket gideri %27, büyük olan öder %21.', 'Basement Ups anketi (alıntılanan yazıya göre).', 'Şirket yemeğini kim öder?', 'Hesap bölüşülür', 'Şirket gideri', 'Büyük olan öder'],
    'joshi-futan#2': ['Çarpanlı örnek: yöneticiler ×1,5, gençler ×0,8, düzenleyenler ×0,5.', 'Çarpanların toplamına bölündüğü için aynı adımlar her kişi sayısında işler.', 'Hesap örneği (¥30.000, 10 kişi)', 'Toplam: 2×1,5 + 6×0,8 + 2×0,5 = 8,8', 'Temel: ¥30.000 ÷ 8,8 ≈ ¥3.409', 'Yöneticiler (×1,5) ≈ ¥5.114 → ¥5.200', 'Gençler (×0,8) ≈ ¥2.727 → ¥2.800', 'Düzenleyenler (×0,5) ≈ ¥1.705 → ¥1.800', 'Toplam: 10.400 + 16.800 + 3.600 = ¥30.800'],
    'sekai-warikan#1': ['Farklı ülkelerde nasıl ödendiğine genel bakış.', 'Yalnızca genel eğilimler. Aynı ülkede bile kuşağa ve duruma göre değişir.', 'Genellikle nasıl ödenir', 'Kore: kıdemli ya da ev sahibi öder (gençler de bölüşür)', 'Çin: davet eden (ev sahibi) öder', 'Almanya: bahşiş isteğe bağlı; hesap yukarı yuvarlanır', 'ABD: bahşiş yemeğin fiyatına eklenir'],
    'sekai-warikan#2': ['Hesap örneği: bahşişli bir ABD hesabını dört kişiye bölmek.', '%18 bahşiş yalnızca bir örnektir; gerçek oranlar yere göre değişir.', 'Bahşişli bölüşüm (4 kişi, $100)', 'Yemek: $100', 'Bahşiş (örn. %18): $100 × 0,18 = $18', 'Toplam: $100 + $18 = $118', 'Kişi başı: $118 ÷ 4 = $29,50'],
    'going-dutch#1': ['«Dutch» deyiminin zaman çizelgesi.', '17. yüzyıl savaşları kuramı, kanıtı olmayan yaygın bir hikâyedir.', '«Dutch»ın zaman çizelgesi', '17. yy: İngiliz–Hollanda savaşlarından mı? (kanıt yok)', '1873: ilk «Dutch treat» (ABD gazetesi)', '1914: «go Dutch» kayıtlı', 'Bugün: «split the bill» de yaygın'],
    'warikan-rekishi#1': ['Her kelimenin ilk kaydından 2026’ya kadar geçen yıllar.', 'Sözlüğe göre ilk kullanım yılından sayılır; kelimeler daha eski olabilir.', 'Kelimeler ne kadar «eski» (2026’ya kadar)', 'Warimae: 2026 − 1737 = 289 yıl', 'Warimae-kanjō: 2026 − 1867 = 159 yıl', 'Warikan: 2026 − 1925 = 101 yıl'],
    'nomanai-hito#1': ['Hesap örneği: içmeyenlere ¥1.000 indirim.', 'İndirim içenlere dağıtılır.', 'Hesap örneği (¥5.000’lik menü, 12 kişi)', 'İndirim: ¥1.000 × 3 = ¥3.000', 'İçen başına ek: ¥3.000 ÷ 9 ≈ ¥333', 'İçenler: 5.000 + 333 = ¥5.333 → ¥5.400', 'İçmeyenler: 5.000 − 1.000 = ¥4.000', 'Toplam: 5.400×9 + 4.000×3 = ¥60.600'],
    'jun-arukoru#1': ['Formülle hesaplanan saf alkol.', 'Formül: ml × oran (%) ÷ 100 × 0,8. Oranı etiketten kontrol edin.', 'Formülü uygulamak', 'Bira %5 500 ml: 500×5÷100×0,8 = 20 g', 'Chuhai %7 350 ml: 350×7÷100×0,8 = 19,6 g', 'Chuhai %7 500 ml: 500×7÷100×0,8 = 28 g', 'Sake %15 180 ml: 180×15÷100×0,8 = 21,6 g'],
    'jun-arukoru#2': ['İçmeyenlerin de rahatça katılabilmesi için hazırlıklar.', 'En önemlisi kimseyi içmeye zorlamamaktır.', 'İçmeyenleri rahat ettirmek', 'Davete «alkolsüz içecekler var» yazın', 'Oturulunca önce herkese ne içmek istediğini sorun', 'Kimseyi içmeye zorlamayın, sormadan doldurmayın', 'İçmeyenler için indirimi önceden belirleyin'],
    'kousei-haibun#0': ['D’Hondt örneği: 4 partiye 6 sandalye.', 'Oyları 1, 2, 3 … ile bölün ve en büyük 6 sonucu alın.', 'D’Hondt örneği (6 sandalye)', 'A 10.000: 10.000 / 5.000 / 3.333 / 2.500 → 4 sandalye', 'B 4.500: 4.500 / (2.250) → 1 sandalye', 'C 3.000: 3.000 / (1.500) → 1 sandalye', 'D 1.000: (1.000) → 0 sandalye', 'En büyük altı: 10.000, 5.000, 4.500, 3.333, 3.000, 2.500'],
    'kousei-haibun#1': ['D’Hondt yönteminin adımları.', 'Adımları izlerseniz herkes aynı sonuca ulaşır.', 'Dört adımda D’Hondt', 'Her grubun sayısını 1, 2, 3 … ile bölün', 'Tüm sonuçları büyükten küçüğe sıralayın', 'Dağıtılacak kadarını yukarıdan alın', 'Her grubun aldığı sayı onun payıdır'],
    'kousei-haibun#2': ['Hesap örneği: 3 bölüm (12, 7 ve 3 kişi) için 10 ödül.', 'Burada D’Hondt ve en büyük kalan yöntemi ikisi de 6, 3 ve 1 verir.', '10 ödül (A 12, B 7, C 3 kişi)', 'D’Hondt A: 12, 6, 4, 3, 2,4, 2 → 6', 'D’Hondt B: 7, 3,5, 2,33 → 3 / C: 3 → 1', 'En büyük kalan: 22 ÷ 10 = ödül başına 2,2 kişi', 'A 5,45 / B 3,18 / C 1,36 → 5, 3, 1', 'Son ödül A’ya (en büyük kesir ,45) → 6, 3, 1'],
    'kaihi-takasugi#0': ['Fazla değişince her konuğun temel fiyatın kaç katını ödediğinin karşılaştırması.', 'Örnek: ¥30.000, 10 kişi (1 düzenleyen). Uyarı 1,2’den itibaren çıkar.', 'Temel fiyatın kaç katı?', 'Hepsi eşit', 'Dzn. ücretsiz, fazla ¥0', 'Dzn. ücretsiz, fazla ¥3.000', 'Dzn. ücretsiz, fazla ¥6.000'],
    'kaihi-takasugi#1': ['Temel fiyat ve katsayı örneği.', '¥3.000 fazlayla konuklar temel fiyatın yaklaşık 1,23 katını öder.', 'Hesap örneği (¥30.000, 10 kişi, düzenleyen ücretsiz)', 'Temel fiyat: 30.000 ÷ 10 = ¥3.000', '¥3.000 fazla: ¥33.000’i 9 kişiye böl', '33.000 ÷ 9 = ¥3.667 → ¥3.700', 'Katsayı: 3.700 ÷ 3.000 ≈ 1,23', '1,2’nin üzerinde, bu yüzden uyarı çıkar'],
    'kaihi-takasugi#2': ['Davete ne yazılmalı.', 'Nedenini bilen kişi tutarı daha kolay kabul eder.', 'Davete ne yazılmalı', 'Toplam gideri ve kişi sayısını yazın', 'Varsa düzenleyen indirimini belirtin', 'Yuvarlama birimini belirtin (örn. ¥100)', 'Fazla varsa ne için kullanılacağını söyleyin'],
  },
  articles: [
    {
      slug: 'keisha-warikan',
      title: 'Hesap kademeli nasıl bölünür: düzenleyen indirimi ve yuvarlama, örneklerle',
      description: 'Kademeli bölüşüm («keisha warikan») nedir, gerçek rakamlarla adım adım nasıl hesaplanır, yuvarlamadan kalanla ne yapılır ve «warikan» kelimesi ne kadar eskidir.',
      lead: 'Kademeli bölüşümde herkes farklı bir tutar öder. En yaygın biçimi, düzenleyene («kanji» denen kişiye) indirim yapmaktır.',
      sections: [
        { h: 'Kademeli bölüşüm nedir?', p: [
          'Olağan bölüşümde herkes eşit öder. Kademeli bölüşümde tutar role ya da konuma bağlıdır. Örneğin yeri ayıran ve parayı toplayan düzenleyen daha az öder.',
          'Sabit bir kural yoktur. «Düzenleyen yarısını öder» ya da «patron 1,5 katını öder» tipik örneklerdir, ama herkesin rahat olduğu bir yöntem üzerinde anlaşın.',
        ] },
        { h: 'Adımlar', p: [
          '(1) Toplam gideri belirleyin. (2) Düzenleyen indirimini belirleyin. (3) İndirimin yarattığı eksiği diğer katılımcılara dağıtın. (4) Az bozuk para gerekmesi için ¥100 veya benzeri bir birime yukarı yuvarlayın.',
          '3. adım, elle hesaplamanın genellikle şaşırdığı yerdir, çünkü sonuç nadiren tam çıkar. Hesap makinesi bunu önler.',
        ] },
        { h: 'Örnek: ¥30.000, 10 kişi, 2 düzenleyen yarı fiyatına', p: [
          'Temel tutar ¥30.000 ÷ 10 = ¥3.000’dir. 2 düzenleyen yarısını (¥1.500) öderse, ikisi birlikte yalnızca ¥3.000 katkıda bulunur. Kalan ¥27.000’i diğer 8 kişi ödemelidir: kişi başı ¥3.375.',
          '¥100’e yukarı yuvarlanınca diğer 8 kişi kişi başı ¥3.400, düzenleyenler kişi başı ¥1.700 öder (yarısı, aynı şekilde yuvarlanmış). Toplam ¥3.400 × 8 + ¥1.700 × 2 = ¥30.600’dür, yani giderden ¥600 fazla.',
          'Para toplamadan önce bu ¥600 ile ne yapılacağına karar verin: bir sonraki etkinliğe aktarmak ya da düzenleyende bırakmak.',
        ] },
        { h: 'Dikkat edilecekler', p: [
          'Para toplamadan önce herkese indirimi, kısa bir gerekçeyle söyleyin; böylece kabul etmesi kolaylaşır.',
          'Fark büyükse bazıları bunu haksız bulur. İndirimden sonra diğerlerinin temel tutarın kaç katını ödediğine bakın. Kanji Warikan bu oranı sonuçta gösterir.',
        ] },
        { h: 'Hesabımız: Organizatör yarım ödeyince ya da hiç ödemeyince diğerleri ne kadar fazla öder?', p: [
          'Bu sitenin hesaplayıcısıyla kişi başı ¥4.000 olan bir buluşmayı (toplam = ¥4.000 × kişi sayısı) 1 organizatörle hesapladık; ¥100’e yukarı yuvarladık.',
          'Organizatör yarı fiyata ödediğinde diğerleri 4 kişide ¥4.600 (1,15×), 6 kişide ¥4.400 (1,10×), 10 kişide ¥4.300 (1,07×), 20 kişide ¥4.200 (1,05×) ödedi. Organizatör ücretsiz olduğunda 4 kişide ¥5.400 (1,35×), 6 kişide ¥4.800 (1,20×), 10 kişide ¥4.500 (1,13×), 20 kişide ¥4.300 (1,07×).',
          'Fark asıl küçük gruplarda hissediliyor. 10 kişiyi geçince organizatör ücretsiz olsa bile kişi başına yalnızca ¥500 kadar ekleniyor.'
        ] },
        { h: 'Pratik kuralımız: 1,2× geçilirse indirimi değiştirin', p: [
          'Yukarıdaki rakamlarda organizatör ücretsiz olunca, grup 6 kişi veya daha azsa diğerleri temel tutarın 1,2 katına ulaşıyor. Bu noktada birinin biraz pahalı bulması gayet doğal.',
          'Ücretsiz yerine yarı fiyat yapın ya da organizatörlüğü 2 kişiye bölün. Sonuçta görünen “temel tutarın kaç katı” değerine bakarak karar vermek konuşmayı çok kolaylaştırır.'
        ] },
      ],
      tips: [
        { h: '«Warikan», «warimae kanjo»nun kısaltmasıdır', p: 'Sözlükler «warikan»ın «warimae kanjo»nun kısaltması olduğunu söyler. Nihon Kokugo Daijiten’de doğrulanan ilk örneklerin «warimae» için 1737, «warimae kanjo» için 1867 ve «warikan» için 1925 olduğu söylenir. Yani kelime Showa döneminden daha eskidir.' },
        { h: 'Artanın kimde kalacağına, o ortaya çıkmadan karar verin', p: 'Yukarı yuvarlama birkaç yüz yen bıraktığında insanlar «bu kimin?» diye sormaya başlar. Toplama duyurusundaki tek bir satır — «artan düzenleyende kalır» ya da «gelecek sefere aktarılır» — kavgayı önler.' },
      ],
      faq: [
        { q: 'Kaç kişiden itibaren kademeli bölüşüm yapılabilir?', a: '2 kişiden itibaren. Kişi sayısı arttıkça, her kişinin üstlendiği indirim payı küçülür.' },
        { q: 'Düzenleyen indirimi ne kadar olmalı?', a: 'Kural yoktur. Yarısı ya da ücretsiz yaygın örneklerdir, ama katılımcılarla birlikte karar verin.' },
        { q: 'Yukarı yuvarlamadan artan parayla ne yapılır?', a: 'Para toplamadan önce karar verin. Bir sonraki etkinliğe aktarabilir ya da düzenleyende bırakabilirsiniz.' },
        { q: 'Kademeli hesap bölüşümü bir uygulama ya da çevrim içi araçla hesaplanabilir mi?', a: 'Evet. Kanji Warikan’da masrafı, kişi sayısını ve organizatör indirimini girersiniz; konukların ve organizatörlerin ne ödeyeceğini ¥100 gibi birimlere yuvarlayarak gösterir. Kayıt gerekmez.' },
      ],
      sources: ['MoneyForward: «warikan» kelimesinin kökeni (Nihon Kokugo Daijiten’den ilk görülme yıllarını verir; Japonca)'],
    },
    {
      slug: 'kanji-shukin-tips',
      title: 'Düzenleyen olarak para toplamayı kolaylaştıran beş ipucu: yuvarlama ve nakitsiz bölüşüm',
      description: 'Artanı, bozuk parayı ve cepten yapılan peşin ödemeyi azaltmak için beş ipucu. Artanı ele almanın dört yolu ve nakitsiz bölüşüm anketlerinin sonuçları da var.',
      lead: 'Para toplamak, düzenleyenlerin en çok kaygılandığı konudur. Birkaç küçük alışkanlık yükü hafifletebilir.',
      sections: [
        { h: '1. Önce yuvarlama kuralını belirleyin', p: [
          'Artan dört şekilde ele alınabilir: aşağı yuvarlamak, yukarı yuvarlamak, düzenleyenin telafi etmesi ya da kademeli bölüşüm. ¥10.000’i 3 kişiye bölmek ¥3.333,33… verir: aşağı yuvarlamak (¥3.333) ¥1 eksik bırakır, yukarı yuvarlamak (¥3.334) ¥2 fazla.',
          'Fark birkaç yenle birkaç yüz yen arasındadır, ama kimin üstleneceği ve fazlayla ne yapılacağı önceden belirlenirse para toplamak çok daha rahat geçer.',
        ] },
        { h: '2. ¥100’e yuvarlayın', p: [
          '¥100’e yukarı yuvarlamak neredeyse hiç bozuk para bırakmaz, ama birkaç yüz yen artar. Fazlanın bir sonraki etkinliğe mi aktarılacağını yoksa düzenleyende mi kalacağını duyuruya yazın.',
        ] },
        { h: '3. Tutarı önceden duyurun', p: [
          'Etkinlik gününden önce tutarı söylerseniz herkes parasını hazırlayabilir. Nakitsiz topluyorsanız hesabı ya da ödeme kimliğini hemen gönderin.',
        ] },
        { h: '4. Peşin ödemeleri azaltın', p: [
          'Düzenleyen her şeyi peşin öderse yük büyüktür ve para gelmezse riski de o üstlenir. Büyük gruplarda rezervasyon sırasında restorana ayrı ödeme yapılıp yapılamayacağını sorun.',
        ] },
        { h: '5. Hesabı ve kaydı bir araca bırakın', p: [
          'Kademeli bölüşüm ve indirimler elle hesaplanınca kolayca yanlış çıkar. Hesap makinesi hızlı ve doğru yanıt verir. «Sayfam»a kimin ne kadar ödediğini kaydederseniz, bir dahaki sefere bakabilirsiniz.',
        ] },
        { h: 'Hesabımız: Yuvarlama birimi büyüdükçe artan para ne kadar çoğalır?', p: [
          '10 kişilik bir grup için ¥20.000 ile ¥60.000 arasındaki tüm tutarları ¥10 adımlarla hesapladık (indirimsiz, yukarı yuvarlama). Ortalama artan para ¥10 birimde ¥45, ¥100’de ¥495, ¥500’de ¥2.494, ¥1.000’de ¥4.994 oldu.',
          '20 kişide ortalama ¥100 ile ¥995, ¥1.000 ile ¥9.994. Kabaca ortalama artan para “kişi sayısı × birim ÷ 2” kadar. ¥1.000 birimi para üstünü kolaylaştırır ama artan para ¥10.000’e yaklaşabilir; ne için kullanılacağını önceden belirleyin.'
        ] },
        { h: 'Küçük bir püf noktası: 500 ile biten tutarda para üstü tek bozuk para', p: [
          'Herkes ¥1.000’lik banknotla öderse ¥3.300 ya da ¥4.300 için ¥700 para üstü gerekir: 3 bozuk para (bir tane ¥500 ve iki tane ¥100). ¥3.400 için 2. ¥3.500 ya da ¥4.500 için tek bir ¥500 yeter.',
          '10 kişi için yalnızca 10 adet ¥500 hazırlamak yeterli. Bütçede biraz pay varsa ¥500’e yuvarlamak düşünülmeye değer.'
        ] },
      ],
      tips: [
        { h: 'Nakitsiz para toplama hâlâ azınlığın alışkanlığıdır', p: 'Ateam’in 2022 anketinde (15 yaş ve üstü, 645 yanıt), %25,4 parayı toplayana verirken nakitsiz ödemişti — yaklaşık 4 kişiden 1’i. En yaygın yöntem PayPay ile bireysel havaleydi.' },
        { h: 'Sonuçlar kime sorulduğuna göre çok değişir', p: '2024’te SoftBank çalışanlarına yapılan ankette yaklaşık %70’i hesabı PayPay havalesiyle bölüşüyordu. Buna karşılık Forbes JAPAN «%80’den fazlası hâlâ nakit ödüyor» diye bildirdi. Farklı gruplar farklı sonuçlar verir; bu yüzden grubunuzun nakitsiz olduğunu varsaymayın. Para toplarken nakit seçeneğini açık bırakın.' },
      ],
      faq: [
        { q: 'Önceden toplamak mı, etkinlik günü mü daha iyi?', a: 'Büyük bir grupta havaleyle önceden toplamak daha kolay olabilir. Küçük bir grupta etkinlik günü de olur. Etkinliğin havasına göre seçin.' },
        { q: 'Biri ödemezse ne yapılır?', a: 'Sakin kalın ve kişiyle özel olarak iletişime geçin. Tutarın dökümünü göstermek yardımcı olur.' },
        { q: 'Parayı toplamanın en kolay yolu nedir?', a: 'Tutarı önceden duyurup girişte toplamak ya da önceden bir ödeme uygulamasıyla göndermelerini istemek kolaydır. Her iki durumda da ¥100 gibi yuvarlamak para üstünü azaltır.' },
      ],
      sources: ['Ateam: nakitsiz bölüşüm anketi (Haziran 2022; Japonca)', 'SoftBank News (29 Ocak 2024; Japonca)', 'Forbes JAPAN: «Hesap bölüşümlerinin %80’den fazlası hâlâ nakit» (Japonca)', 'Curythm: artanı ele alma, 4 yöntemin karşılaştırması (Japonca)'],
    },
    {
      slug: 'joshi-futan',
      title: 'Şirket yemeklerinde üstlerin daha fazla ödemesi: oranı çarpanlarla belirlemek',
      description: 'Bir şirket yemeğinde yöneticinin ya da kıdemli çalışanın ne kadar fazla ödeyeceğini çarpanlarla belirleme, hesap örneği ve şirket yemeklerinin nasıl ödendiğine dair anket sonuçlarıyla.',
      lead: 'Şirket yemeklerinde yöneticiler ve kıdemliler çoğu zaman daha fazla öder. Sabit bir oran yoktur; işte düşünme yollarından bazıları.',
      sections: [
        { h: 'Sabit bir kural yoktur', p: [
          'Yöneticinin ne kadar fazla ödemesi gerektiğini söyleyen bir yasa ya da kural yoktur. Şirketin ve bölümün geleneğine, tutara ve katılanların hislerine göre karar verin.',
        ] },
        { h: 'Çarpanlar, kişi sayısı değişince hesabı basit tutar', p: [
          '(1) Bir temel tutar belirleyin. (2) Her konum için temel tutarın kaç katını ödeyeceğini belirleyin. (3) Gideri çarpanların toplamına bölün. Kişi sayısı değişirse bu üç adımı yineleyin.',
          'Örnek: ¥30.000, 10 kişi. 2 yönetici ×1,5, 6 genç çalışan ×0,8, 2 düzenleyen ×0,5. Çarpanlar toplamı 2×1,5 + 6×0,8 + 2×0,5 = 8,8’dir. Temel tutar ¥30.000 ÷ 8,8 ≈ ¥3.409’dur.',
          'Yöneticiler yaklaşık ¥5.114, gençler yaklaşık ¥2.727 ve düzenleyenler yaklaşık ¥1.705 öder. ¥100’e yukarı yuvarlanınca: yöneticiler ¥5.200, gençler ¥2.800, düzenleyenler ¥1.800. Toplam ¥10.400 + ¥16.800 + ¥3.600 = ¥30.800’dür, yani ¥800 fazla.',
        ] },
        { h: 'Çarpanlarda abartmayın', p: [
          'Fark büyükse yemek, yalnızca gücü yetenlerin katılabildiği bir etkinliğe dönüşür. Yöneticiler için yaklaşık ×1,2–1,5 ile başlamak ayarı kolaylaştırır. Bu kaba bir ölçüdür, kural değil.',
        ] },
        { h: 'Önceden haber verin', p: [
          'Tutarların gerekçesini yöneticilere de gençlere de önceden açıklayın. Hesap geldiğinde öğrenmek, isteyerek ödemeyi zorlaştırır.',
        ] },
        { h: 'Hesabımız: Patron 1,5× öderse diğerleri yalnızca ¥200 kazanır', p: [
          '10 kişilik, 1 patronlu ¥40.000’lik bir yemekte kişi başı temel tutar ¥4.000. 1,5× olunca patron ¥5.800, diğerleri ¥3.800; 2× olunca ¥7.300 ve ¥3.700; 3× olunca ¥10.000 ve ¥3.400 öder.',
          'Patron ¥1.800 fazla öder ama diğerlerinin her biri yalnızca ¥200 tasarruf eder. 5 kişide tasarruf ¥300, 20 kişide ¥100. Kalabalık grupta patronun fazlası bir indirimden çok bir jest; istemenin biçimi de buna göre değişir.'
        ] },
        { h: 'Teşekkürü tutara değil, sağladığı şeye göre edin', p: [
          'Sadece “fazla ödediğiniz için teşekkürler” biraz resmî durur. “Sizin sayenizde yeni gelenler yalnızca ¥3.800 ödedi, ikinci yıldakiler de rahatça katılabildi” gibi bir cümle çok daha iyi karşılanır.',
          '2 aşamada yapmak da işe yarar: yemeğin sonunda organizatörden birkaç söz, ertesi gün de bir mesaj.'
        ] },
      ],
      tips: [
        { h: 'Şirket yemekleri en çok eşit bölüşülerek ödenir', p: 'Basement Ups anketinde şirket yemekleri şöyle ödeniyordu: eşit bölüşüm %37, şirket gideri %27, büyük olan öder %21 (anketi tanıtan yazıda tarih yok). «Patron herkesin hesabını öder» ana örüntü değildir.' },
        { h: 'Yarıdan biraz fazlası yöneticinin ısmarlamasını ister', p: 'Mynavi News’in 2017 anketinde (303 kişi) %57,8 yöneticilerinin kendilerine ikram etmesini isteyeceğini, %42,2 ise istemeyeceğini söyledi. 10 kişiden 4’ünden fazlası bunu beklemiyor. Yönetici daha fazla ödese bile, tutarı «teşekkürler» demesi kolay bir düzeyde tutmak çekingenliği azaltır.' },
      ],
      faq: [
        { q: 'Yönetici genellikle kaç kat fazla öder?', a: 'Standart bir sayı yoktur. ×1,2–1,5 gibi örnekler var, ama şirketinizin geleneğine uyun.' },
        { q: 'Kanji Warikan çarpanları destekliyor mu?', a: 'Kanji Warikan, düzenleyen indirimini ve fazlayı ayarlamanıza izin verir. Ayrıca diğerlerinin temel tutarın kaç katını ödediğini gösterir.' },
        { q: 'Patrondan daha fazla ödemesini nasıl isterim?', a: 'Genelde organizatör önceden sorar: “Bu sefer biraz daha fazla katkıda bulunabilir misiniz?” Bir oran ya da tutar önermek karar vermeyi kolaylaştırır.' },
      ],
      sources: ['Financial Field: «Astım patronum oldu…» (Basement Ups anketi; Japonca)', 'Mynavi News: «Yöneticinizin size ikram etmesini ister misiniz?» (2017; Japonca)'],
    },
    {
      slug: 'sekai-warikan',
      title: 'Dünyada hesap nasıl bölünür: Kore, Çin, Almanya ve ABD',
      description: 'Kore’de kıdemli olan öder, Çin’de ev sahibi, Almanya’da bahşiş isteğe bağlıdır ve yukarı yuvarlamak yaygındır, ABD’de bahşiş eklenir. Ödemede kültürel farklar, kaynaklarıyla.',
      lead: 'Japonya’da hesabı bölmek olağan olsa da «kim ödemeli» fikri dünyada çok farklıdır. İş seyahati, yurt dışında eğitim ya da yabancı arkadaşlarla yemek öncesinde işe yarar.',
      sections: [
        { h: 'Kore: genellikle kıdemliler ve ev sahipleri öder, ama bu değişiyor', p: [
          'Kore’de şirket akşam yemeğine «hoesik» denir. Korea JoongAng Daily’ye göre, kıdemli kişinin ya da toplantının ev sahibinin (özellikle iş hayatında) herkes için ödemesi hâlâ yaygındır.',
          'Öte yandan gençler giderek hesabı bölüşüyor. Korea Times, Z kuşağının yalnızca kendi sipariş ettiğini ödemeye eğilimli olduğunu bildiriyor; bu, sırayla ödemeye alışkın eski kuşaklara soğuk gelebilir.',
        ] },
        { h: 'Çin: ev sahibi öder; bölüşmek yakın ilişkiler içindir', p: [
          'Çin’de davet eden (ev sahibi), samimiyetini göstererek tutara bakmadan hemen öder. Bazı açıklamalar, çok yakın arkadaşlar dışında bölüşmenin (AA) hesapçılık sayılabileceğini söyler.',
          'Arkadaşlar arasında sırayla ikram etmek de yaygındır. Pekin ve Şanghay gibi şehirlerde gençler, ödeme uygulamalarının hesap bölme özelliklerinin de yardımıyla hesabı bölüşür. Ancak şehre ve kuşağa göre farklar büyüktür; bu yüzden genelleme yapmamak daha güvenlidir.',
        ] },
        { h: 'Almanya: bahşiş isteğe bağlıdır; yukarı yuvarlamak yaygındır', p: [
          'Berlin’in resmî turizm bilgileri bahşişin isteğe bağlı olduğunu söyler — bir gelenektir, zorunluluk değil. Restoranlar genellikle hesaba servis ücreti eklemez; bu yüzden sade restoranlarda ve kafelerde bir sonraki tutara yukarı yuvarlamak gelenektir.',
        ] },
        { h: 'ABD: bahşiş yemeğin fiyatına eklenir', p: [
          'Amerikan restoranlarında bahşiş yemeğin fiyatına eklenir. Birçok yerde ödeme ekranında bahşiş yüzdesini seçebilirsiniz. «Gratuity» ya da «service charge» hesaba zaten dahil olabilir; bu yüzden kontrol edin.',
          'Bölüşürken bahşişin eşit mi yoksa herkesin yediğiyle orantılı mı dağıtılacağına önceden karar verin.',
        ] },
        { h: 'Hesabımız: 8 kişilik ¥48.000’lik bir yemeği 4 ülkenin usulüyle ödemek', p: [
          'Japon usulü eşit bölünce kişi başı ¥6.000. Amerikan restoranındaki gibi %18 bahşiş eklenince toplam ¥56.640, kişi başı ¥7.080; %20 ile kişi başı ¥7.200.',
          'Kore’de sık görüldüğü gibi 2 büyük kişi 1,5 pay öderse onlar ¥8.000, kalan 6 kişi ¥5.400 öder. Almanya’daki gibi herkes kendi siparişini öderse tutar siparişe göre değişir. Aynı yemek, ödeme şekline göre kişi başı ¥1.000’den fazla farklı olabilir.'
        ] },
        { h: 'Yabancı arkadaşlarla ilk cümlede anlaşın', p: [
          'Farklı ödeme kültüründen insanlarla oturur oturmaz karar vermek işi kolaylaştırır. “Shall we split it evenly?” ya da “Separate checks?” sormanın kolay yollarıdır.',
          'Bahşiş kültürü olan ülkelerde baştan “bahşiş dahil bölelim” demek, sonunda yeniden hesap yapmaktan kurtarır.'
        ] },
      ],
      tips: [
        { h: 'Çin’de uygulamalar bölüşmeye yardımcı olur', p: 'Çin’in ödeme uygulamalarında hesap bölme özellikleri vardır. Açıklamalara göre Alipay’de «AA» işlevi, WeChat’te grup sohbetlerinde hesap bölme işlevi bulunur. Uygulamalar bölüşmenin psikolojik engelini azaltır.' },
        { h: 'Aynı ülkede bile kuşaklar farklıdır', p: 'Kore’de gençler daha sık bölüşür, Çin şehirlerinde de öyle. «Bu ülkede böyle yapılır» diye varsaymayın; «ayrı mı, birlikte mi?» diye sormak en güvenlisidir.' },
      ],
      faq: [
        { q: 'Yurt dışında hesabı bölmek kabalık mıdır?', a: 'Ülkeye ve duruma bağlıdır. Çin’de yakın olmadığınız biriyle bölüşmekten kaçınılabilir. Emin değilseniz önce oranın geleneğini sorun.' },
        { q: 'Bölüşürken bahşiş nasıl ele alınır?', a: 'Eşit ya da yenene göre dağıtabilirsiniz. Önceden karar vermek ödemeyi rahatlatır.' },
        { q: 'Kore’de hesap nasıl bölünür?', a: 'Büyüğün ya da davet edenin ödemesi geleneği hâlâ güçlü; ancak gençler arasında bölüşmenin yaygınlaştığı söyleniyor. İlişkiye göre değişir, en güvenlisi sormaktır.' },
      ],
      sources: ['Korea JoongAng Daily: «I’ll get it. My treat!»', 'Korea Times: Z kuşağı tam masrafı bölüşüyor', 'eChineseLearning: «AA» (hesabı bölmek) ne zaman ödenir', 'Berlin.de: bahşiş', 'JAL Card: ABD’de bahşiş (Japonca)'],
    },
    {
      slug: 'going-dutch',
      title: 'Hesabı bölmeye neden «going Dutch» denir? Mit ve bilinenler',
      description: '«Going Dutch»ın kökeni. İngiliz–Hollanda savaşlarından kalma hakaret hikâyesinin kanıtı var mı? Sözlüklerin ve köken bilimi kaynaklarının söyledikleri, sade bir dille.',
      lead: 'İngilizcede hesabı bölmeye «going Dutch» denir. Neden Hollandalılar?',
      sections: [
        { h: 'Anlam: herkes kendi payını öder', p: [
          '«Dutch treat» ve «going Dutch», bir kişinin herkes için ödemesi yerine her kişinin kendi payını ödemesi anlamına gelir. Japoncadaki «warikan»a karşılık gelir.',
        ] },
        { h: 'Yaygın hikâye: İngiliz–Hollanda savaşları', p: [
          'Yaygın olarak anlatılan bir hikâye, İngiltere ile Hollanda arasındaki 17. yüzyıl savaşlarında İngilizlerin Hollandalıları cimri diye alay ettiğini ve deyimin böyle doğduğunu söyler. Bir web dergisi olan Atlas Obscura da bu rekabetin köken olabileceği ihtimalini aktarır.',
        ] },
        { h: 'Sözlüklerin görüşü: kanıt bulunamadı', p: [
          'Dictionary.com bu hikâyeyi destekleyen bir kanıt bulamadığını söyler. «Dutch treat» ilk kez 1873’te Missouri’de bir gazetede kayıtlıdır ve en güçlü görüş, bunun 19. yüzyıl Amerikan deyimi olduğudur. Fiil biçimi «go Dutch» 1914’te kayıtlıdır.',
          'Dictionary.com, buradaki «Dutch»ın Hollanda halkını değil, «Pennsylvania Dutch»ı (Alman ve İsviçre kökenli göçmenler) kastediyor olabileceğini açıklar. Başka bir kaynak «Dutch»ın «Alman» anlamında kullanıldığını söyler. Yani «Dutch»ın kimi kastettiği konusunda bile görüşler farklıdır.',
        ] },
        { h: 'Kullanım üzerine bir not', p: [
          'Yabancılarla konuşurken «Let’s split the bill.» diyebilir ve deyimin kökenini düşünmenize gerek kalmaz.',
        ] },
        { h: 'İngilizce para toplama mesajı örnekleri', p: [
          '“It comes to 3,800 yen each. Please pay me by Friday. Cash or PayPay is fine.” (Kişi başı bu tutar; cumaya kadar nakit ya da PayPay ile ödeyin.)',
          'Organizatörlerin indirimi varsa yanlış anlaşılmasın diye nedenini ekleyin: “The organizers pay a little less, so it is 4,300 yen for everyone else.”'
        ] },
        { h: 'Kademeli bölüşüm İngilizcede nasıl söylenir?', p: [
          'Herkesin farklı ödediği bir bölüşüm için tek bir kelime yok. “Split it unevenly” ya da “split it by ratio” anlamı verir.',
          'Birinin kaç pay ödediğini söylemek, örneğin “The boss pays 1.5 shares.”, somut ve anlaşılırdır.'
        ] },
      ],
      tips: [
        { h: 'Bunun için başka İngilizce deyimler de var', p: '«Split the bill» ve «Let’s split it» basitçe hesabı bölmek demektir ve herkes anlar. İçlerinde «Dutch» yoktur, bu yüzden köken bilimi için endişelenmenize gerek yok.' },
        { h: 'Eğlenceli köken hikâyelerine karşı dikkatli olun', p: 'Kelime kökenleri hakkındaki ilginç hikâyeler kolayca yayılır ve çoğu zaman kanıtsız genel kanıya dönüşür. Burada olduğu gibi sözlük editörleri bazen «kanıt yok» yazar. «Şöyle bir kuram olduğu söylenir…» demek daha doğrudur.' },
      ],
      faq: [
        { q: '«Going Dutch» bir hakaret midir?', a: 'Köken kuramlarından biri, deyimin Hollandalılarla alay ettiğini söyler; bu yüzden bazı insanlar buna dikkat eder. Gerçek köken bilinmiyor, bu yüzden «split the bill» güvenli bir alternatiftir.' },
        { q: 'Ne zamandan beri kullanılıyor?', a: '«Dutch treat»ın en eski örneğinin 1873 tarihli bir Amerikan gazetesinden olduğu söylenir, «go Dutch» ise 1914’te kayıtlıdır.' },
        { q: 'Hesabı bölmek için en yaygın İngilizce ifade hangisi?', a: '“Split the bill” en yaygın olanıdır. “Go Dutch” da anlaşılır ama bazıları biraz eski moda bulur.' },
      ],
      sources: ['Dictionary.com: going Dutch', 'Atlas Obscura: The Warlike Origins of «Going Dutch»', 'World Wide Words: Going Dutch'],
    },
    {
      slug: 'warikan-rekishi',
      title: '«Warikan»ın tarihi ve kökeni: «kakushutsu»dan «warikan»a',
      description: '«Warikan» kelimesi ne kadar eski? Sözlüklerdeki ilk görülme yıllarıyla izliyoruz: Muromachi döneminin sonunda «kakushutsu», Edo döneminde «warimae» ve Showa döneminin başında «warikan».',
      lead: 'Düşünmeden kullandığınız «warikan» kelimesi, Muromachi dönemine (1573’ten önce) uzanan kelimelerin en yeni biçimidir.',
      sections: [
        { h: 'Muromachi döneminin sonu: «kakushutsu»', p: [
          'Muromachi döneminin sonlarında (16. yüzyıl), herkesin biraz para ya da mal katması «kakushutsu» diye anılırdı. Bu eşit bölüşmek anlamına gelmiyordu; herkes yapabildiğini verirdi.',
        ] },
        { h: '1737: «warimae»', p: [
          'Nihon Kokugo Daijiten’e göre, eşit pay anlamına gelen «warimae»nin en eski örneği 1737’ye aittir — Edo döneminin ortası. «Warimae», para toplanırken ya da dağıtılırken her kişiye ayrılan paydır.',
        ] },
        { h: '1867: «warimae kanjo»; 1925: «warikan»', p: [
          '«Warimae kanjo»nun en eski örneğinin 1867’ye ait olduğu söylenir (Edo döneminin son yılları). Kısa biçim «warikan»ın 1925’e ait olduğu söylenir (Taisho döneminin sonu). «割り勘» yazımının Showa döneminin başında yayıldığı söylenir.',
        ] },
        { h: 'Bugünkü «warikan» yaklaşık 100 yıl öncesine uzanır', p: [
          '«Warikan» kelimesi yaklaşık 100 yıllık kayıtlara kadar izlenebilir. Ancak sözlükteki ilk görülme yılı «doğrulanan en eski örnektir»; kelimenin kullanılmaya başladığı yıl olması şart değildir. Daha önce kullanılmış olabilir.',
        ] },
        { h: 'Yılları saydık: Kelimenin kısalması ne kadar sürdü?', p: [
          'Sözlüklerdeki en eski örnekleri yan yana koyunca “warimae”den (1737) “warimae kanjo”ya (1867) 130 yıl, oradan “warikan”a (1925) 58 yıl geçmiş. 2026’da “warikan” kayıtlarda 101 yaşında.',
          'Uzun bir kelimenin kullanıldıkça kısaldığı görülüyor. Bugün katakana ile de sık yazılıyor.'
        ] },
        { h: 'Warikan için başka kelimeler ve ne zaman kullanılacakları', p: [
          'Eşit bölüşüm için “kinto-wari” ya da “atama-wari”; yalnızca yediğini ödemek için “jippi seisan” ya da “kakuji barai”; role göre farklı tutarlar için “keisha warikan”. Doğru kelime yanlış anlamaları önler.',
          'Para toplama mesajında yalnızca “warikan” genelde “eşit” diye anlaşılır. Tutarlar farklıysa en başta “kademeli bölüşüm” yazın.'
        ] },
      ],
      tips: [
        { h: '«Hesabı bölmek»ten geldiği kuramı doğrulanamadı', p: 'Sıkça «warikan, “hesabı bölmek”ten gelir» açıklamasına rastlanır, ama incelediğimiz kapsamda bunu doğrudan destekleyen bir ifade bulamadık. Sözlükler bunun «warimae kanjo»nun kısaltması olduğunu söyler.' },
        { h: 'Edo döneminden beri aynı fikir için birkaç kelime vardı', p: 'Aynı anlam, döneme göre küçük değişikliklerle «kakushutsu», «warimae» ve «warimae kanjo» ile ifade edildi. Bugünkü kademeli bölüşüm, eşit bölüşme fikrine konum farklarını ekleyen yeni bir biçim olarak görülebilir.' },
      ],
      faq: [
        { q: 'Hesabı bölmek yalnızca Japonya’ya özgü bir gelenek mi?', a: 'Hayır. İngilizcede «going Dutch» ve «split the bill» vardır. Ancak kimin ödediği ülkeye göre değişir.' },
        { q: '«Warikan»daki «kan» ne anlama gelir?', a: 'Sözlükler bunun «warimae kanjo»nun kısa biçimi olduğunu söyler ve «kan»ın «kanjo»dan (hesap) geldiği kabul edilir.' },
        { q: 'Warikan anlamına gelen başka kelimeler neler?', a: '“Kinto-wari”, “atama-wari”, “kakuji barai”, “jippi seisan” ve “keisha warikan” yaygındır. Yönteme uygun kelimeyi seçmek para toplarken karışıklığı önler.' },
      ],
      sources: ['MoneyForward: «warikan» kelimesinin kökeni (Nihon Kokugo Daijiten’den ilk görülme yıllarını verir; Japonca)'],
    },
    {
      slug: 'nomanai-hito',
      title: 'İçmeyenler nasıl ödemeli: eşit, daha az ya da ayrı hesap',
      description: 'Alkollü bir buluşmada içmeyenlerin ödemesi için üç yol, artıları ve eksileriyle. Bir ankette %30’dan fazlası şirket yemeklerindeki ödeme biçiminden memnun değildi.',
      lead: 'İçenlerin ve içmeyenlerin eşit ödemesi adil mi? Düzenleyenlerin sık zorlandığı bir konu.',
      sections: [
        { h: 'Üç yol', p: [
          '(1) Herkes eşit öder. En basit olanı, ama içmeyenler genellikle memnun olmaz. (2) İçmeyenler biraz daha az öder. ¥500–1.000 indirim yaygındır. (3) İçecekler ayrı hesapta. Adildir çünkü herkes içtiğini öder, ama daha zahmetlidir.',
        ] },
        { h: '(2) için örnek', p: [
          'Örnek: 12 kişi için ¥5.000’lik sınırsız içecekli menü (9 kişi içer, 3 kişi içmez). 3 içmeyen ¥1.000 indirim alır. Birlikte ¥3.000 daha az öderler ve 9 içen bu farkı paylaşır. ¥3.000 ÷ 9 ≈ ¥333, yani içenler ¥5.333 öder, yukarı yuvarlanınca ¥5.400. İçmeyenler ¥4.000 öder.',
          'Toplam ¥5.400 × 9 + ¥4.000 × 3 = ¥60.600’dür, yani ¥60.000’lik giderden ¥600 fazla.',
        ] },
        { h: 'Önceden belirleyin ve davete yazın', p: [
          'Yemekten sonra biri «içenler daha fazla ödemeli» derse kavga çıkar. Davette «içmeyenlere ¥1.000 indirim» gibi tek bir satır varsa, katılanlar kendileri seçebilir.',
        ] },
        { h: 'Kimseyi içmeye zorlamayın', p: [
          'İçmemenin birçok nedeni vardır: vücut yapısı, araç kullanmak, sağlık. Nedenini sormasanız bile «daha ucuz» bir seçenek sunmak, içmeyenlerin rahatça katılmasına yardımcı olur.',
        ] },
        { h: 'Hesabımız: İçmeyenlere %30 indirim ya da yarı fiyat', p: [
          '10 kişilik ¥50.000’lik bir yemekte, ¥100’e yuvarlayarak: 1 içmeyen kişiye %30 indirimle içenler ¥5.200, o ¥3.600 öder. 2 kişide ¥5.400 ve ¥3.700; 3 kişide ¥5.600 ve ¥3.900.',
          'Yarı fiyatla 2 içmeyende içenler ¥5.600, onlar ¥2.800; 3 içmeyende ¥5.900 ve ¥2.900 öder. İçmeyen 3 veya daha fazlaysa yarı fiyat yerine %30 indirim, içenlerin ek ödemesini kişi başı yaklaşık ¥600’de tutar.'
        ] },
        { h: 'Mesaja eklenecek bir satır', p: [
          '“İçmeyenler ¥3.600 öder (sınırsız içecek payı düşüldü).” Tutarı ve nedeni birlikte yazmak, kimsenin konuyu kendisinin açmasına gerek bırakmaz.',
          'Herkesin içmemek için kendi nedenleri var. Sadece “içmeyenler” yazmak açıklama yapmadan seçmeyi sağlar.'
        ] },
      ],
      tips: [
        { h: '%30’dan fazlası içkili buluşmalardaki ödemeden memnun değildi', p: 'pring’in 2018 anketinde insanların %30’dan fazlası şirket yemeklerindeki ödeme biçiminden memnun değildi ve ödemeden gidenler gibi sorunlar bildirildi.' },
        { h: '«İçmeyenlerin de eşit ödemesi» hakkındaki hoşnutsuzluk hâlâ duyuluyor', p: 'Mynavi News’in 2026 tarihli bir yazısı da içmeyenlerin içenlerle aynı tutarı ödemesinden duyulan hoşnutsuzluğu ve bunu «işin uzantısı» olarak kabul edemeyen sesleri aktardı (yazıdan bir yüzde doğrulanamadı). Çin ziyafetleri için de alkol ve sigaranın fazla tüketilmesi nedeniyle eşit bölüşmenin adil olmadığı belirtiliyor. Bu, sınırları aşan bir kaygı.' },
      ],
      faq: [
        { q: 'Yalnızca alkolsüz içecek içenlere nasıl davranılır?', a: 'Sınırsız içecekli menülerde yalnızca alkolsüz içenlerin biraz daha az ödediği örnekler var. Farkı düzenleyen belirler ve davete yazar.' },
        { q: 'En çok düzenleyen içiyorsa?', a: 'Düzenleyen indirimini içme miktarındaki farklardan ayrı düşünün. İkisini de davete yazmak kabul edilmesini kolaylaştırır.' },
        { q: 'Sınırsız içecek paketinde içmeyenler de aynı mı öder?', a: 'Birçok mekân paketi herkese uygular, bu yüzden çoğu zaman aynı olur. Rahatsız ediyorsa diğerleri içmeyenlerin payından biraz üstlenebilir.' },
      ],
      sources: ['Mynavi News (7 Kasım 2026; Japonca)', 'pring: şirket içki buluşmalarında ödeme anketi (2018; Japonca)', 'eChineseLearning: «AA» (hesabı bölmek) ne zaman ödenir'],
    },
    {
      slug: 'jun-arukoru',
      title: 'İçecekleri «saf alkol» olarak saymak: 500 ml bira yaklaşık 20 g, peki bir kutu chuhai?',
      description: 'Bir içki her zaman bir içki değildir. Japonya Sağlık, Çalışma ve Refah Bakanlığı alkolü saf alkolün gramı olarak sayar. Bira, chuhai ve sake için formül ve örnekler.',
      lead: 'Hükûmet içecekleri bardakla değil, saf alkol gramıyla sayar. İşte az bilinen hesap.',
      sections: [
        { h: '«Saf alkol» nedir?', p: [
          'Sağlık, Çalışma ve Refah Bakanlığı’nın sağlığı gözeten içki içme rehberi, içecekteki saf alkol miktarına dikkat etmenin ve kendi sınırınızı belirlemenin önemli olduğunu söyler.',
          'Formül şudur: hacim (ml) × alkol oranı (%) ÷ 100 × 0,8. 0,8, alkolün yoğunluğudur.',
        ] },
        { h: 'Hesaplayalım', p: [
          '%5’lik 500 ml bira 500 × 5 ÷ 100 × 0,8 = 20 g eder. Rehber aynı değeri örnek olarak verir.',
          'Aynı formülle %7’lik 350 ml’lik bir kutu chuhai yaklaşık 19,6 g, %7’lik 500 ml’lik kutu 28 g ve %15’lik bir go (180 ml) sake yaklaşık 21,6 g eder. Bunlar formülle hesaplanmış değerlerdir; oran ürüne göre değişir, bu yüzden etikete bakın.',
        ] },
        { h: 'Bakanlığın rehberi', p: [
          'Rehber, günlük ortalama saf alkol miktarının erkeklerde 40 g ve üzeri, kadınlarda 20 g ve üzeri olmasının yaşam tarzı hastalıkları riskini artırdığını söyler.',
          'Bu, «buraya kadar güvenli» çizgisi değildir ve kişisel dayanıklılığı göstermez. Etki yaşa, cinsiyete ve vücut yapısına göre değişir.',
        ] },
        { h: 'Düzenleyenlerin aklında tutması gerekenler', p: [
          'Japonya’nın ulusal temel planı, normalde içmeyen insanlara içmeleri için baskı yapılmamasını ister.',
          'Alkolle ilgili taciz kasıt olmadan da ortaya çıkabilir ve zorla içirmek akut alkol zehirlenmesine, hatta ölüme yol açmıştır. Önce alkolsüz içecekleri sormak içmeyenleri rahatlatır ve bu, düzenleyenin işinin bir parçasıdır.',
        ] },
        { h: 'Hızlı tablo: Bir içki kaç gram?', p: [
          'Varsayılan hacim ve derecelerle, “ml × derece × 0,8” formülüyle: orta boy fıçı bira (350 ml, %5) 14,0 g, highball ya da limonlu sour (350 ml, %7) 19,6 g, bir go sake (180 ml, %15) 21,6 g, bir kadeh şarap (120 ml, %12) 11,5 g.',
          'Hacim ve derece mekâna göre değişir, bu yüzden bunlar yaklaşık değerlerdir. Yine de bira ile sour arasında 1,4 kat fark olduğu görülüyor.'
        ] },
        { h: 'Kaçıncı bardakta 20 g’a ulaşılır?', p: [
          '20 g’ı sınır alırsak bu yaklaşık 1,4 orta bira, aşağı yukarı 1 highball ya da sour eder; sake ise tek bir go ile sınırı aşar.',
          '2 saatlik sınırsız pakette üç ya da dört içki, ne içilirse içilsin 40 g civarına çıkar. Organizatörün alkolsüz içecek sipariş etmeyi kolaylaştırması iyi olur.'
        ] },
      ],
      tips: [
        { h: '«Bir içki» 1,4 kat fazla içerebilir', p: 'Aynı 500 ml’de %5’lik bira 20 g, %7’lik chuhai 28 g’dır. 28 ÷ 20 = 1,4 olduğundan alkol 1,4 kat fazladır. Sınırsız içecekli bir buluşmada bardak sayısı yerine orana bakmak, aşırıya kaçmamaya yardımcı olur.' },
        { h: '«0,8» ağırlıkla ilgilidir', p: 'Formüldeki 0,8, alkolün yoğunluğudur (aynı hacimdeki suya göre ağırlığı). Gram, alkolün ağırlığını ölçer; bu, içtiğiniz mililitreden farklı bir sayımdır.' },
      ],
      faq: [
        { q: 'Saf alkol nasıl hesaplanır?', a: 'Hacim (ml) × oran (%) ÷ 100 × 0,8. Örneğin %5’lik 500 ml bira 20 g’dır.' },
        { q: 'Erkekler için 40 g ve kadınlar için 20 g güvenli miktar mıdır?', a: 'Hayır. Bunlar, ulaşıldığında ya da aşıldığında yaşam tarzı hastalıkları riskinin arttığı söylenen günlük ortalamalardır. Güvenli bir miktar değildir ve kişisel dayanıklılık da değildir.' },
        { q: 'Buluşmada biri içmiyorsa ne yapılır?', a: 'İçmesi için baskı yapmayın ve alkolsüz içecekler bulundurun. Etki vücut yapısına göre değişir, bu yüzden kimseyi zorlamayın.' },
        { q: 'Bir highball’da ne kadar saf alkol var?', a: '350 ml ve %7 ise yaklaşık 19,6 g. Bardak boyutuna ve dereceye göre değişir, yaklaşık değer olarak düşünün.' },
      ],
      sources: ['Sağlık, Çalışma ve Refah Bakanlığı: sağlığı gözeten içki içme rehberi (Japonca)'],
    },
    {
      slug: 'kousei-haibun',
      title: 'Tam bölünmeyeni nasıl paylaştırmalı: seçimlerin D’Hondt yöntemini ödüllere uygulamak',
      description: 'Ödülleri ya da parayı grup büyüklüğüne göre paylaştırmak neredeyse hiç tam çıkmaz. Seçimlerde sandalye dağıtmak için kullanılan D’Hondt yöntemini ve en büyük kalan yöntemini denedik.',
      lead: 'Büyüklükleri farklı üç bölüme 10 bingo ödülü dağıtmak istiyorsunuz. Seçimlerde sandalyelerin dağıtılma biçimi yardımcı olabilir.',
      sections: [
        { h: 'Seçimlerde de «tam bölünmeme» sorunu var', p: [
          'Nispi temsilde sandalyeler oylara göre verilir, ama rakamlar neredeyse hiç tam çıkmaz. Bu yüzden belirli bir hesap yöntemi kullanılır.',
          'Japonya’da Temsilciler Meclisi ve Danışmanlar Meclisi, nispi sandalyeler için D’Hondt yöntemini kullanır.',
        ] },
        { h: 'D’Hondt nasıl işler', p: [
          'Her grubun sayısını 1, 2, 3 ve devamıyla bölün; sandalyeleri, bitene kadar en büyük sonuçlara (bölümlere) verin.',
          'Bir seçim örneğinde, 10.000, 4.500, 3.000 ve 1.000 oyu olan dört partiye 6 sandalye dağıtmak 4, 1, 1 ve 0 sandalye verir.',
        ] },
        { h: '10 ödül dağıtmak', p: [
          'A bölümünde 12, B’de 7 ve C’de 3 kişi (toplam 22) olsun ve 10 ödül bulunsun. D’Hondt ile A 6, B 3 ve C 1 alır.',
          'En büyük kalan yönteminde, ödül başına düşen kişi sayısına bölünür (22 ÷ 10 = 2,2), tam sayılar dağıtılır ve kalanlar en büyük kalanlara verilir. Bu örnekte de A için 6, B için 3 ve C için 1 çıkar.',
        ] },
        { h: 'Yöntem sonucu değiştirebilir', p: [
          'En büyük kalan yöntemi tuhaf bir etkiyle bilinir: toplamı artırmak bir grubun payını azaltabilir («Alabama paradoksu»).',
          'Dağıtmadan önce yöntemi belirleyip duyurun; sonra tartışma çıkmaz.',
        ] },
        { h: 'Hesabımız: 6, 3 ve 1 kişilik takımlara 5 ödül', p: [
          'D’Hondt yöntemiyle 6 kişilik takım 4, 3 kişilik takım 1, 1 kişilik takım 0 alır. En büyük kalan yöntemiyle 3, 2 ve 0 çıkar. Kişi sayıları aynı olsa da ortadaki takımın payı yönteme göre değişir.',
          'D’Hondt büyük takımları biraz kayırır. Yöntemi önceden belirlemek sonuca itirazı azaltır.'
        ] },
        { h: 'Hesabımız: Artan ¥900’ü 3 departmana bölmek', p: [
          '12, 7 ve 3 kişilik departmanlar için dokuz adet ¥100’ü kişi sayısına göre böldük. Hem D’Hondt hem en büyük kalan ¥500, ¥300 ve ¥100 veriyor.',
          'Böyle orantılı bölmek, küçük departmanları belirsiz bir “artan para büyük takımın ikinci mekânına” sözünden daha çok ikna eder.'
        ] },
      ],
      tips: [
        { h: 'D’Hondt adını Belçikalı bir bilginden alır', p: 'Yöntem adını Belçikalı hukukçu Victor D’Hondt’tan alır. Onun bunu 1899’da önerdiği ve ertesi yıl Belçika alt meclis seçiminde kullanıldığı söylenir.' },
        { h: 'Artan para için de kullanılabilir', p: 'Birkaç düzenleyen ¥100’e yukarı yuvarlamadan artan fazlayı paylaştığında aynı fikir işe yarar. Her kişinin yük payını «oy» gibi ele alın; elinizde gerekçeli bir paylaştırma yolu olur.' },
      ],
      faq: [
        { q: 'D’Hondt yöntemi nedir?', a: 'Her grubun sayısını 1, 2, 3 … ile bölüp en büyük sonuçlara vermek. Japonya’da nispi temsil seçimlerinde kullanılır.' },
        { q: 'En büyük kalan yönteminden farkı nedir?', a: 'En büyük kalan yöntemi standart bir kotaya böler, tam sayıları dağıtır ve kalanları en büyük kalanlara verir. Sonuçlar aynı çıkabilir de çıkmayabilir de.' },
        { q: 'Hesap tam bölünmezse ne yapılır?', a: 'Genelde ¥100 gibi bir birime yuvarlanır ve artan paranın ne için kullanılacağı belirlenir. Birkaç gruba bölünecekse D’Hondt ve benzeri yöntemler işe yarar.' },
      ],
      sources: ['Shimane Valiliği Seçim Kurulu: D’Hondt yöntemiyle sandalye dağıtımı (Japonca)', 'Seijiyama: nispi sandalyeler için D’Hondt yöntemi (Japonca)', 'All About: nispi sandalyeler nasıl dağıtılır (Japonca)'],
    },
    {
      slug: 'kaihi-takasugi',
      title: 'Payınızın çok yüksek olup olmadığını nasıl kontrol edersiniz: temel fiyatın katları, anket rakamları ve davete ne yazılmalı',
      description: '«Temel fiyatın kaç katı?» diye sorarak payın çok yüksek olup olmadığını kontrol etme yolu, hesap örnekleriyle. Ayrıca şirket yemekleri anketi ve davetinize ne yazmanız gerektiği.',
      lead: 'Düzenleyen fazla ya da indirim eklediğinde, diğerlerinin tutarı biraz yükselir. İşte aşılıp aşılmadığını rakamlarla kontrol etmenin bir yolu.',
      sections: [
        { h: '«Çok yüksek»i temel fiyata oranla değerlendirin', p: [
          'Burada toplam giderin toplam kişi sayısına bölünmesine «temel fiyat» denir. Her konuğun temel fiyatın kaç katını ödediğine bakınca ek miktar bir bakışta anlaşılır.',
          'Kanji Warikan, bu katsayı 1,2’ye ya da üstüne ulaştığında bir uyarı gösterir. Bu bizim kendi koyduğumuz bir ölçüdür; hukuki ya da ankete dayalı bir standart değildir.',
        ] },
        { h: 'Örnek: ¥30.000, 10 kişi, değişen fazlayla', p: [
          '¥30.000 ve 10 kişi (1 düzenleyen) için temel fiyat ¥30.000 ÷ 10 = ¥3.000’dür. Düzenleyen ödemezse ve fazla ¥0, ¥3.000 ya da ¥6.000 olursa, her konuk ¥3.400, ¥3.700 ya da ¥4.000 öder (¥100’e yukarı yuvarlanmış).',
          'Katsayılar 3.400 ÷ 3.000 ≈ 1,13, 3.700 ÷ 3.000 ≈ 1,23 ve 4.000 ÷ 3.000 ≈ 1,33’tür. Fazla sıfır olsa bile, düzenleyenin ödememesi diğerlerinin tutarını yaklaşık 1,13 kata çıkarır.',
        ] },
        { h: 'Anket rakamları da yardımcı olur', p: [
          'pring’in 2018 anketinde bir şirket yemeği için ortalama «istenen» pay, sıradan çalışanlar için ¥2.636, bölüm müdürleri ve üstü için ¥16.186’ydı. Anket ayrıca insanların gerçekte ödediğiyle arasındaki büyük farka da işaret etti.',
          'Şirket yemeklerindeki ödeme biçiminden %30’dan fazlasının memnun olmadığı da bildirildi. Ancak bu anket yaklaşık sekiz yıllık ve etkinliğin türüne bağlı. Bugünün yaygın fiyatını göstermez; bu yüzden birçok başvuru noktasından biri olarak alın.',
        ] },
        { h: 'Dökümü davete yazın', p: [
          'Yalnızca tutarı duyunca pahalı görünür. Düzenleyen indirimi ya da fazlanın ne için kullanılacağı hakkında bir satır eklemek, kabul edilme olasılığını artırır.',
          'Kanji Warikan’daki (Japonca sürüm) «katılımcılara mesaj», düzenleyen indirimini, yuvarlama birimini ve giderin üzerinde ne kadar fazla toplandığını otomatik olarak yazar.',
        ] },
        { h: 'Hesabımız: 1,2× sınırını aşmayan en yüksek kâr', p: [
          '1 organizatör ve indirimsiz, diğerlerinin temel tutarın en fazla 1,2 katını ödediği en yüksek kârı aradık: ¥30.000 ve 10 kişi için ¥6.000, ¥20.000 ve 5 kişi için ¥4.000, ¥50.000 ve 10 kişi için ¥10.000, ¥100.000 ve 20 kişi için ¥20.000.',
          'Her seferinde tam olarak masrafın %20’si çıktı. “Organizatör kârı masrafın %20’sine kadar” ücret belirlerken kullanışlı bir pratik kuraldır.'
        ] },
        { h: '“Fazla aldın” dedirtmeyen duyuru', p: [
          'Dökümü parantez içinde ekleyin: “Ücret ¥3.300 (mekân ¥30.000 + organizatörün emeği için ¥3.000, 10 kişiye bölündü)”.',
          'Bunu baştan söylemek, sonradan fark edilen artan paradan herkes için çok daha rahattır.'
        ] },
      ],
      tips: [
        { h: 'Aynı fazla, kişi azaldığında daha ağır gelir', p: '¥3.000’lik fazlayı 9 konuğa bölmek kişi başı yaklaşık ¥333, 4 kişiye bölmek ise ¥750 eder. Küçük buluşmalarda aynı fazla daha büyük bir katsayı verir; bu yüzden önce katsayıya bakın.' },
        { h: 'Katsayı bir «dikkat» işaretidir, yasak değil', p: '1,2 katın üstü yapılamaz demek değildir. Nedenini önceden açıkladıysanız ve herkes kabul ediyorsa sorun yoktur. Önemli olan para toplamadan önce açıklamaktır.' },
      ],
      faq: [
        { q: 'Hangi katsayıya kadar kabul edilebilir?', a: 'Sabit bir standart yoktur. Kanji Warikan 1,2’den itibaren uyarı gösterir, ama bu yalnızca bir ölçüdür. Önemli olan nedeni önceden açıklamaktır.' },
        { q: 'Temel fiyat nedir?', a: 'Toplam giderin toplam kişi sayısına bölünmesi. Kanji Warikan bunu ¥100 gibi bir birime yukarı yuvarlar ve katsayıyı bununla hesaplar.' },
        { q: 'Ne kadar fazla normaldir?', a: 'Sabit bir değer yoktur. Önce ¥0 fazlayla hesaplayın, sonra ek tutarın temel fiyatın kaç katı olduğuna bakın.' },
        { q: 'Organizatör emeği için ne kadar alabilir?', a: 'Bir kural yok. Bu sitenin hesaplarına göre diğerleri temel tutarın en fazla 1,2 katını ödeyecekse kârın üst sınırı masrafın %20’sidir.' },
      ],
      sources: ['Şirket içki buluşmaları anket raporu (pring, 2018, @Press aracılığıyla; Japonca)'],
    },
  ],
};

import type { LangPack } from '../types';
import { demoNums } from './util';

const n = demoNums('ms');

/** Bahasa Melayu. Kandungan terhad kepada apa yang dinyatakan oleh sumber yang dipetik; contoh dikira dalam yen (¥) dan dibundarkan ke atas kepada ¥100. */
export const PACK: LangPack = {
  ui: {
    brand: 'Kanji Warikan', crumbHome: 'Kanji Warikan', crumbCol: 'Artikel', crumbLabel: 'Laluan halaman',
    tips: 'Perlu tahu', faq: 'Soalan lazim', src: 'Sumber', more: 'Artikel berkaitan', use: 'Buka kalkulator', all: 'Semua artikel', read: 'Baca artikel',
    checked: (d) => `Disemak pada ${d}. Angka dan peraturan boleh berubah. Untuk perkara cukai atau undang-undang, rujuk juga pakar atau sumber rasmi. Rajah dibuat khas untuk halaman ini.`,
    idxTitle: 'Panduan untuk penganjur majlis', idxDesc: 'Panduan untuk penganjur: bayaran berperingkat, pengganda untuk pegawai atasan, cara membayar di pelbagai negara, asal-usul «going Dutch» dan banyak lagi. Disertakan sumber.',
    idxLead: 'Sumber disenaraikan di hujung setiap artikel. Ini contoh, bukan peraturan: putuskan bersama kumpulan anda. Contoh dikira dalam yen Jepun (¥) kerana laman ini bermula di Jepun.',
    faqTitle: 'Soalan lazim: membahagi bil dan mengutip wang', faqDesc: 'Jawapan kepada soalan lazim tentang membahagi bil, mengutip wang dan pembundaran, serta cara menggunakan Kanji Warikan. Setiap artikel ada sumber.',
    faqLead: 'Soalan lazim penganjur tentang membahagi bil dan mengutip wang. Butiran ada dalam setiap artikel.', faqTool: 'Tentang alat ini', faqBy: 'Soalan daripada setiap artikel',
    related: 'Berkaitan', footer: 'Artikel dan soalan lazim',
  },
  toolFaq: [
    { q: 'Adakah Kanji Warikan percuma?', a: 'Ya, percuma.' },
    { q: 'Apa yang boleh dikira?', a: 'Ia mengira pembahagian bil berperingkat, iaitu setiap orang membayar jumlah yang berbeza. Ia menyokong diskaun untuk penganjur dan pembundaran ke atas kepada unit pilihan anda.' },
    { q: 'Bolehkah saya guna keputusan itu seperti sedia ada?', a: 'Itu hanya satu contoh cara membahagi. Bersetujulah dengan kumpulan tentang diskaun dan tentang apa yang dilakukan dengan wang lebihan.' },
  ],
  links: [['keisha-warikan', 'Cara membahagi bil secara berperingkat'], ['kanji-shukin-tips', 'Lima petua mengutip wang'], ['kaihi-takasugi', 'Cara menyemak sama ada bayaran terlalu tinggi'], ['sekai-warikan', 'Cara membayar di seluruh dunia']],
  dict: {
    warnMore: 'Cara menyemak sama ada bayaran terlalu tinggi',
    nav: { guide: 'Cara guna', calc: 'Cara pengiraan' },
    guidePage: {
      title: 'Cara guna | Kanji Warikan', description: 'Panduan langkah demi langkah kalkulator untuk penganjur, diterangkan pada skrin sebenar.',
      h1: 'Cara guna', lead: 'Kotak merah menunjukkan di mana setiap langkah terpakai. Ketik mana-mana bahagian atau tekan «Seterusnya» untuk melihat semuanya.',
      pins: ['Masukkan jumlah kos. «Bundar kepada» menentukan unit pembundaran jumlah.', 'Gunakan + dan − untuk menetapkan jumlah orang (termasuk penganjur) dan bilangan penganjur.', 'Pilih lebihan yang dikehendaki penganjur: bagi setiap penganjur atau untuk semua penganjur sekali gus.', 'Pilih diskaun penganjur: 30%, separuh, percuma atau peratusan mana-mana. Ketik sekali lagi untuk membatalkan.', 'Tekan «Kira» untuk melihat keputusan.', 'Lihat berapa yang dibayar oleh tetamu dan penganjur, jumlah yang terkumpul dan lebihan. Jumlah yang tinggi memaparkan nota kecil.'],
      tryIt: 'Buka kalkulator', done: '✓ Itulah semua langkahnya', nav: ['Langkah ', '◀ Kembali', 'Seterusnya ▶'],
    },
    calcPage: {
      title: 'Cara pengiraan | Kanji Warikan', description: 'Cara Kanji Warikan menentukan bahagian setiap orang, diterangkan dengan rajah dan contoh.',
      h1: 'Cara pengiraan', lead: 'Kami mencari jumlah terkecil bagi setiap tetamu yang masih mengumpul wang yang diperlukan.',
      stepsH: 'Empat langkah',
      steps: ['Tentukan jumlah yang diperlukan\nkos + lebihan yang dikehendaki', 'Naikkan jumlah tetamu\nsatu unit pembundaran setiap kali', 'Cari jumlah penganjur\njumlah tetamu × (1 − diskaun)\ndibundarkan ke bawah', 'Ambil jumlah tetamu pertama\nyang mengumpul cukup'],
      legend: { cost: 'Kos', profit: 'Lebihan', guest: 'Jumlah tetamu', org: 'Jumlah penganjur' },
      exH: 'Contoh', exIntro: `Kos ${n.E}, 10 orang (1 penganjur), penganjur tidak membayar, lebihan ${n.P}`,
      barCaption: 'Terkumpul = kos + lebihan',
      exRows: [`Diperlukan: ${n.E} + ${n.P} = ${n.need}`, `9 tetamu × ${n.prev} = ${n.prevSum} → tidak cukup`, `9 tetamu × ${n.g} = ${n.gSum} → cukup!`, `Penganjur membayar ${n.f(0)}. Lebihan = ${n.gSum} − ${n.E} = ${n.profit}`],
      noteH: 'Perlu tahu', notes: ['Kos tidak akan pernah terkurang.', 'Oleh sebab jumlah dibundarkan kepada unit yang dipilih, lebihan boleh menjadi sedikit lebih tinggi daripada yang anda masukkan.'],
    },
  },
  fig: {
    keisha: ['Carta bar untuk 10 orang: 2 penganjur membayar ¥1,700 seorang, 8 orang lagi ¥3,400 seorang.', '¥30,000 untuk 10 orang, 2 penganjur separuh harga (dibundarkan ke atas kepada ¥100).', 'Jumlah seorang (¥30,000 / 10 orang)', 'Pgj.', '2 penganjur = separuh / 8 lagi = sama'],
    shukin: ['Membahagi ¥10,000 kepada 3 orang: dibundarkan ke bawah ¥3,333 (kurang ¥1); ke atas ¥3,334 (lebih ¥2).', '¥10,000 ÷ 3 = ¥3,333.33… Putuskan dahulu cara menangani bakinya.', '¥10,000 ÷ 3 orang: bakinya', 'Bundar ke bawah', '¥3,333 × 3', '= ¥9,999 (kurang ¥1)', '→ penganjur menampung ¥1', 'Bundar ke atas', '¥3,334 × 3', '= ¥10,002 (lebih ¥2)', '→ simpan / untuk lain kali'],
    joshi: ['Tinjauan cara membayar jamuan syarikat: bahagi sama rata 37%, ditanggung syarikat 27%, yang lebih tua membayar 21%.', 'Cara membayar jamuan syarikat (tinjauan Basement Ups; artikel tidak menyatakan tarikh).', 'Bagaimana jamuan syarikat dibayar?', 'Bahagi sama rata', 'Ditanggung syarikat', 'Yang lebih tua membayar'],
    world: ['Cara empat negara menguruskan bil. Korea: yang lebih kanan biasanya membayar. China: tuan rumah membayar. Jerman: tip bersifat sukarela, pembundaran ke atas lazim. AS: tip ditambah.', 'Berbeza mengikut negara, generasi dan keadaan. Ini hanya kecenderungan.', 'Korea', 'Yang kanan / tuan rumah membayar', 'Anak muda lebih kerap berkongsi', 'China', 'Biasanya tuan rumah membayar', 'Berkongsi: antara rakan rapat', 'Jerman', 'Tip bersifat sukarela', 'Pembundaran ke atas lazim', 'AS', 'Tip ditambah pada bil', 'Semak sama ada sudah termasuk'],
    dutch: ['Dua teori dibandingkan. Tiada bukti ditemui untuk teori hinaan daripada perang Inggeris–Belanda; asal daripada slanga Amerika abad ke-19 dianggap lebih mungkin.', '«Dutch treat» pertama kali direkodkan pada 1873 dan «go Dutch» pada 1914.', 'Cerita yang popular', 'Hinaan daripada', 'perang Inggeris–Belanda', '→ tiada bukti ditemui', 'Pandangan yang lebih mungkin', 'Slanga Amerika abad ke-19', 'Mula-mula muncul dalam akhbar 1873', '→ maksud «Dutch» masih dipertikaikan'],
    history: ['Garis masa: «kakushutsu» pada akhir zaman Muromachi, «warimae» pada 1737, «warimae kanjo» pada 1867, «warikan» pada 1925.', 'Tahun-tahun ini ialah contoh tertua yang disahkan dalam sebuah kamus besar Jepun, belum tentu ketika perkataan itu mula digunakan.', 'abad ke-16', 'kakushutsu', '1737', 'warimae', '1867', 'warimae kanjo', '1925', 'warikan', '«Warikan» ialah singkatan «warimae kanjo»'],
    nomanai: ['Tiga cara: semua membayar sama, yang tidak minum membayar sedikit kurang, atau minuman dikira berasingan.', 'Tiada satu jawapan yang betul. Putuskan dahulu dan tulis dalam jemputan.', 'Sama untuk semua', 'Mudah', 'tetapi boleh menimbulkan rungutan', 'Lebih murah untuk yang tidak minum', 'Diskaun ¥500–1,000', 'Beritahu lebih awal', 'Minuman berasingan', 'Bayar ikut yang diminum', 'Lebih leceh'],
    alcohol: ['Contoh alkohol tulen: 500 ml bir 5% ialah 20 g, 350 ml chuhai 7% ialah 19.6 g, 500 ml chuhai 7% ialah 28 g dan satu go (180 ml) sake 15% ialah 21.6 g.', 'Formula: isi padu (ml) × kandungan alkohol ÷ 100 × 0.8. Kandungan berbeza mengikut produk.', 'Alkohol tulen dalam minuman biasa', 'Bir 5% 500 ml', 'Tin chuhai 7% 350 ml', 'Tin chuhai 7% 500 ml', 'Sake 15% 1 go (180 ml)'],
  },
  extra: {
    'keisha-warikan#1': ['Empat langkah pembahagian berperingkat.', 'Langkahnya sentiasa sama. Jika bilangan orang berubah, ulang mengikut urutan.', 'Cara mengira', 'Tentukan jumlah kos', 'Tentukan diskaun penganjur', 'Agihkan kekurangan kepada yang lain', 'Bundar ke atas kepada ¥100 supaya baki wang kecil'],
    'keisha-warikan#2': ['Contoh pengiraan: ¥30,000, 10 orang, 2 penganjur separuh harga.', '8 orang lagi membayar ¥3,400 dan penganjur ¥1,700. Terkumpul lebih ¥600.', 'Contoh pengiraan (¥30,000, 10 orang)', 'Asas: ¥30,000 ÷ 10 = ¥3,000', 'Penganjur separuh: ¥1,500 × 2 = ¥3,000', 'Baki: ¥30,000 − ¥3,000 = ¥27,000', '¥27,000 ÷ 8 = ¥3,375 → ¥3,400', 'Jumlah: 3,400×8 + 1,700×2 = ¥30,600'],
    'kanji-shukin-tips#1': ['Perbandingan cara menangani baki apabila ¥10,000 dibahagi tiga.', '¥10,000 yang sama meninggalkan kekurangan atau lebihan yang berbeza mengikut peraturan.', 'Membahagi ¥10,000 kepada tiga orang', '¥10,000 ÷ 3 = ¥3,333.33…', 'Ke bawah: ¥3,333 × 3 = ¥9,999 (kurang ¥1)', 'Ke atas: ¥3,334 × 3 = ¥10,002 (lebih ¥2)', 'Kepada ¥100: ¥3,400 × 3 = ¥10,200 (lebih ¥200)'],
    'kanji-shukin-tips#2': ['Aliran mengutip wang tanpa anda menanggung untuk semua orang dahulu.', 'Umumkan jumlah dahulu dan catat segalanya supaya tiada masalah kemudian.', 'Aliran tanpa menanggung untuk semua dahulu', 'Semasa menempah, tanya sama ada bil boleh diasingkan', 'Umumkan jumlah dan cara pembayaran lebih awal', 'Kutip pada hari itu atau sebelumnya', 'Catat siapa membayar berapa'],
    'joshi-futan#1': ['Tinjauan cara membayar jamuan syarikat: bahagi sama rata 37%, ditanggung syarikat 27%, yang lebih tua membayar 21%.', 'Tinjauan Basement Ups (menurut artikel yang dipetik).', 'Siapa membayar jamuan syarikat?', 'Bahagi bil', 'Ditanggung syarikat', 'Yang lebih tua membayar'],
    'joshi-futan#2': ['Contoh dengan pengganda: pengurus ×1.5, kakitangan junior ×0.8, penganjur ×0.5.', 'Kerana dibahagi dengan jumlah pengganda, langkah yang sama terpakai untuk sebarang bilangan orang.', 'Contoh pengiraan (¥30,000, 10 orang)', 'Jumlah: 2×1.5 + 6×0.8 + 2×0.5 = 8.8', 'Asas: ¥30,000 ÷ 8.8 ≈ ¥3,409', 'Pengurus (×1.5) ≈ ¥5,114 → ¥5,200', 'Junior (×0.8) ≈ ¥2,727 → ¥2,800', 'Penganjur (×0.5) ≈ ¥1,705 → ¥1,800', 'Jumlah: 10,400 + 16,800 + 3,600 = ¥30,800'],
    'sekai-warikan#1': ['Gambaran cara membayar di pelbagai negara.', 'Hanya kecenderungan umum. Malah dalam sebuah negara, berbeza mengikut generasi dan keadaan.', 'Cara membayar yang biasa', 'Korea: yang kanan atau tuan rumah membayar (anak muda juga berkongsi)', 'China: yang menjemput (tuan rumah) membayar', 'Jerman: tip sukarela; bil dibundarkan ke atas', 'AS: tip ditambah pada harga makanan'],
    'sekai-warikan#2': ['Contoh pengiraan: membahagi bil AS dengan tip kepada empat orang.', 'Tip 18% hanyalah contoh; kadar sebenar berbeza mengikut tempat.', 'Bahagi dengan tip (4 orang, $100)', 'Makanan: $100', 'Tip (cth. 18%): $100 × 0.18 = $18', 'Jumlah: $100 + $18 = $118', 'Seorang: $118 ÷ 4 = $29.50'],
    'going-dutch#1': ['Garis masa ungkapan «Dutch».', 'Teori perang abad ke-17 ialah cerita popular tanpa bukti.', 'Garis masa «Dutch»', 'Abad ke-17: daripada perang Inggeris–Belanda? (tiada bukti)', '1873: «Dutch treat» pertama (akhbar AS)', '1914: «go Dutch» direkodkan', 'Kini: «split the bill» juga lazim'],
    'warikan-rekishi#1': ['Bilangan tahun sejak rekod pertama setiap perkataan hingga 2026.', 'Dikira dari tahun penggunaan pertama menurut kamus; perkataan itu mungkin lebih tua.', 'Betapa «tuanya» perkataan itu (hingga 2026)', 'Warimae: 2026 − 1737 = 289 tahun', 'Warimae-kanjō: 2026 − 1867 = 159 tahun', 'Warikan: 2026 − 1925 = 101 tahun'],
    'nomanai-hito#1': ['Contoh pengiraan: diskaun ¥1,000 untuk yang tidak minum.', 'Diskaun diagihkan kepada yang minum.', 'Contoh pengiraan (set ¥5,000, 12 orang)', 'Diskaun: ¥1,000 × 3 = ¥3,000', 'Tambahan setiap peminum: ¥3,000 ÷ 9 ≈ ¥333', 'Peminum: 5,000 + 333 = ¥5,333 → ¥5,400', 'Bukan peminum: 5,000 − 1,000 = ¥4,000', 'Jumlah: 5,400×9 + 4,000×3 = ¥60,600'],
    'jun-arukoru#1': ['Alkohol tulen dikira dengan formula.', 'Formula: ml × kandungan (%) ÷ 100 × 0.8. Semak kandungan pada label.', 'Menggunakan formula', 'Bir 5% 500 ml: 500×5÷100×0.8 = 20 g', 'Chuhai 7% 350 ml: 350×7÷100×0.8 = 19.6 g', 'Chuhai 7% 500 ml: 500×7÷100×0.8 = 28 g', 'Sake 15% 180 ml: 180×15÷100×0.8 = 21.6 g'],
    'jun-arukoru#2': ['Persediaan supaya yang tidak minum juga dapat menyertai dengan tenang.', 'Yang paling penting ialah tidak memaksa sesiapa minum.', 'Membuat yang tidak minum selesa', 'Tulis «minuman tanpa alkohol tersedia» dalam jemputan', 'Apabila duduk, tanya dahulu minuman pilihan setiap orang', 'Jangan memaksa minum atau menuang tanpa bertanya', 'Tentukan diskaun untuk yang tidak minum lebih awal'],
    'kousei-haibun#0': ['Contoh D’Hondt: 6 kerusi untuk 4 parti.', 'Bahagikan undi dengan 1, 2, 3 … lalu ambil 6 hasil terbesar.', 'Contoh D’Hondt (6 kerusi)', 'A 10,000: 10,000 / 5,000 / 3,333 / 2,500 → 4 kerusi', 'B 4,500: 4,500 / (2,250) → 1 kerusi', 'C 3,000: 3,000 / (1,500) → 1 kerusi', 'D 1,000: (1,000) → 0 kerusi', 'Enam terbesar: 10,000, 5,000, 4,500, 3,333, 3,000, 2,500'],
    'kousei-haibun#1': ['Langkah kaedah D’Hondt.', 'Jika mengikut langkahnya, sesiapa pun mendapat keputusan yang sama.', 'D’Hondt dalam empat langkah', 'Bahagikan jumlah setiap kumpulan dengan 1, 2, 3 …', 'Susun semua hasil dari terbesar ke terkecil', 'Ambil dari atas sebanyak yang hendak diagihkan', 'Bilangan yang diperoleh setiap kumpulan ialah bahagiannya'],
    'kousei-haibun#2': ['Contoh pengiraan: 10 hadiah untuk 3 jabatan (12, 7 dan 3 orang).', 'Di sini D’Hondt dan baki terbesar kedua-duanya memberi 6, 3 dan 1.', '10 hadiah (A 12, B 7, C 3 orang)', 'D’Hondt A: 12, 6, 4, 3, 2.4, 2 → 6', 'D’Hondt B: 7, 3.5, 2.33 → 3 / C: 3 → 1', 'Baki terbesar: 22 ÷ 10 = 2.2 orang bagi setiap hadiah', 'A 5.45 / B 3.18 / C 1.36 → 5, 3, 1', 'Hadiah terakhir kepada A (pecahan terbesar .45) → 6, 3, 1'],
    'kaihi-takasugi#0': ['Perbandingan berapa kali ganda harga asas yang dibayar setiap tetamu apabila lebihan berubah.', 'Contoh: ¥30,000, 10 orang (1 penganjur). Nota muncul dari 1.2.', 'Berapa kali ganda harga asas?', 'Semua sama', 'Pgj. percuma, lebihan ¥0', 'Pgj. percuma, lebihan ¥3,000', 'Pgj. percuma, lebihan ¥6,000'],
    'kaihi-takasugi#1': ['Contoh harga asas dan gandaan.', 'Dengan lebihan ¥3,000, tetamu membayar kira-kira 1.23 kali ganda harga asas.', 'Contoh pengiraan (¥30,000, 10 orang, penganjur percuma)', 'Harga asas: 30,000 ÷ 10 = ¥3,000', 'Lebihan ¥3,000: bahagi ¥33,000 kepada 9', '33,000 ÷ 9 = ¥3,667 → ¥3,700', 'Gandaan: 3,700 ÷ 3,000 ≈ 1.23', 'Melebihi 1.2, jadi nota muncul'],
    'kaihi-takasugi#2': ['Apa yang perlu ditulis dalam jemputan.', 'Orang lebih mudah menerima jumlah apabila tahu sebabnya.', 'Apa yang perlu ditulis dalam jemputan', 'Nyatakan jumlah kos dan bilangan orang', 'Sebut diskaun penganjur jika ada', 'Nyatakan unit pembundaran (cth. ¥100)', 'Jika ada lebihan, nyatakan untuk apa'],
  },
  articles: [
    {
      slug: 'keisha-warikan',
      title: 'Cara membahagi bil secara berperingkat: diskaun penganjur dan pembundaran, dengan contoh',
      description: 'Apakah pembahagian berperingkat («keisha warikan»), cara mengiranya langkah demi langkah dengan angka sebenar, apa yang dilakukan dengan baki pembundaran dan betapa tuanya perkataan «warikan».',
      lead: 'Dalam pembahagian berperingkat, setiap orang membayar jumlah yang berbeza. Bentuk yang paling lazim ialah memberi diskaun kepada penganjur (yang dipanggil «kanji»).',
      sections: [
        { h: 'Apakah pembahagian berperingkat?', p: [
          'Dalam pembahagian biasa, semua orang membayar sama. Dalam pembahagian berperingkat, jumlahnya bergantung pada peranan atau kedudukan. Contohnya, penganjur yang menempah tempat dan mengutip wang membayar lebih sedikit.',
          'Tiada peraturan tetap. «Penganjur bayar separuh» atau «bos bayar 1.5 kali» ialah contoh tipikal, tetapi bersetujulah dengan sesuatu yang selesa untuk semua orang.',
        ] },
        { h: 'Langkah-langkahnya', p: [
          '(1) Tentukan jumlah kos. (2) Tentukan diskaun penganjur. (3) Agihkan kekurangan akibat diskaun itu kepada peserta lain. (4) Bundar ke atas kepada ¥100 atau seumpamanya supaya tidak banyak baki wang kecil.',
          'Langkah (3) ialah bahagian yang sering silap jika dikira dengan tangan, kerana hasilnya jarang tepat. Kalkulator mengelakkannya.',
        ] },
        { h: 'Contoh: ¥30,000, 10 orang, 2 penganjur separuh harga', p: [
          'Jumlah asasnya ialah ¥30,000 ÷ 10 = ¥3,000. Jika 2 penganjur membayar separuh (¥1,500), mereka berdua hanya menyumbang ¥3,000. Baki ¥27,000 mesti dibayar oleh 8 orang lagi: ¥3,375 seorang.',
          'Dibundarkan ke atas kepada ¥100, 8 orang lagi membayar ¥3,400 seorang dan penganjur ¥1,700 seorang (separuh, dibundarkan dengan cara yang sama). Jumlahnya ¥3,400 × 8 + ¥1,700 × 2 = ¥30,600, iaitu ¥600 lebih daripada kos.',
          'Putuskan sebelum mengutip apa yang dilakukan dengan ¥600 ini: dibawa ke acara seterusnya atau dibiarkan pada penganjur.',
        ] },
        { h: 'Perkara yang perlu diberi perhatian', p: [
          'Beritahu semua orang tentang diskaun sebelum mengutip, dengan sebab ringkas; ia akan lebih mudah diterima.',
          'Jika bezanya besar, sebahagian orang akan rasa tidak adil. Selepas diskaun, semak berapa kali ganda jumlah asas yang dibayar oleh orang lain. Kanji Warikan memaparkan nisbah ini dalam keputusan.',
        ] },
        { h: 'Kiraan kami: berapa lebih yang dibayar orang lain jika penganjur bayar separuh atau percuma?', p: [
          'Kami mengira dengan kalkulator laman ini satu majlis ¥4,000 seorang (jumlah = ¥4,000 × bilangan orang) dengan 1 penganjur, dibundarkan ke atas kepada ¥100.',
          'Apabila penganjur bayar separuh, yang lain membayar ¥4,600 bagi 4 orang (1.15×), ¥4,400 bagi 6 (1.10×), ¥4,300 bagi 10 (1.07×) dan ¥4,200 bagi 20 (1.05×). Apabila penganjur percuma: ¥5,400 bagi 4 (1.35×), ¥4,800 bagi 6 (1.20×), ¥4,500 bagi 10 (1.13×) dan ¥4,300 bagi 20 (1.07×).',
          'Bezanya benar-benar terasa dalam kumpulan kecil. Melebihi 10 orang, walaupun penganjur percuma, setiap orang hanya menambah kira-kira ¥500.'
        ] },
        { h: 'Panduan kami: melepasi 1.2×, tukar cara diskaun', p: [
          'Dalam angka di atas, penganjur percuma menyebabkan orang lain mencapai 1.2 kali jumlah asas apabila kumpulan 6 orang atau kurang. Pada tahap itu, wajarlah ada yang rasa agak mahal.',
          'Tukar percuma kepada separuh harga, atau bahagikan peranan penganjur kepada 2 orang. Membuat keputusan sambil melihat angka "berapa kali jumlah asas" dalam keputusan menjadikan perbincangan jauh lebih mudah.'
        ] },
      ],
      tips: [
        { h: '«Warikan» ialah singkatan «warimae kanjo»', p: 'Kamus menyatakan «warikan» ialah singkatan «warimae kanjo». Contoh pertama yang disahkan dalam Nihon Kokugo Daijiten dikatakan 1737 untuk «warimae», 1867 untuk «warimae kanjo» dan 1925 untuk «warikan». Jadi perkataan ini lebih tua daripada era Showa.' },
        { h: 'Putuskan siapa mendapat baki sebelum baki itu wujud', p: 'Apabila pembundaran ke atas meninggalkan beberapa ratus yen, orang mula bertanya «ini milik siapa?». Satu baris dalam notis pengutipan — «baki untuk penganjur» atau «dibawa ke lain kali» — mengelakkan pertengkaran.' },
      ],
      faq: [
        { q: 'Mulai berapa orang pembahagian berperingkat boleh dibuat?', a: 'Mulai 2 orang. Semakin ramai orang, semakin kecil bahagian diskaun yang ditanggung setiap orang.' },
        { q: 'Berapakah diskaun untuk penganjur?', a: 'Tiada peraturan. Separuh atau percuma ialah contoh biasa, tetapi putuskan bersama peserta.' },
        { q: 'Apa yang dilakukan dengan wang baki pembundaran ke atas?', a: 'Putuskan sebelum mengutip. Boleh dibawa ke acara seterusnya atau dibiarkan pada penganjur.' },
        { q: 'Bolehkah pembahagian berperingkat dikira dengan aplikasi atau alat dalam talian?', a: 'Boleh. Dalam Kanji Warikan anda masukkan kos, bilangan orang dan diskaun penganjur, lalu ia mengira bahagian tetamu dan penganjur, dibundarkan kepada ¥100 atau seumpamanya. Tanpa pendaftaran.' },
      ],
      sources: ['MoneyForward: asal-usul perkataan «warikan» (menyatakan tahun kemunculan pertama daripada Nihon Kokugo Daijiten; dalam bahasa Jepun)'],
    },
    {
      slug: 'kanji-shukin-tips',
      title: 'Lima petua supaya penganjur lebih mudah mengutip wang: pembundaran dan bahagi bil tanpa tunai',
      description: 'Lima petua untuk mengurangkan baki, wang kecil dan bayaran pendahuluan dari poket sendiri. Termasuk empat cara menangani baki dan keputusan tinjauan tentang bahagi bil tanpa tunai.',
      lead: 'Mengutip wang ialah perkara yang paling merisaukan penganjur. Beberapa tabiat kecil boleh meringankan beban.',
      sections: [
        { h: '1. Tentukan dahulu peraturan pembundaran', p: [
          'Baki boleh ditangani dalam empat cara: bundar ke bawah, bundar ke atas, penganjur menampung, atau pembahagian berperingkat. ¥10,000 dibahagi 3 orang memberi ¥3,333.33…: bundar ke bawah (¥3,333) kurang ¥1, bundar ke atas (¥3,334) lebih ¥2.',
          'Bezanya hanya beberapa yen hingga beberapa ratus yen, tetapi jika diputuskan dahulu siapa yang menanggung dan apa yang dilakukan dengan lebihan, pengutipan menjadi jauh lebih lancar.',
        ] },
        { h: '2. Bundar kepada ¥100', p: [
          'Pembundaran ke atas kepada ¥100 hampir tidak meninggalkan wang kecil, tetapi beberapa ratus yen akan berlebih. Tulis dalam notis sama ada lebihan dibawa ke acara seterusnya atau kekal pada penganjur.',
        ] },
        { h: '3. Umumkan jumlah lebih awal', p: [
          'Jika anda memberitahu jumlah sebelum hari itu, orang boleh menyediakan wang. Jika mengutip tanpa tunai, hantar akaun atau ID pembayaran bersama-sama.',
        ] },
        { h: '4. Kurangkan bayaran pendahuluan', p: [
          'Jika penganjur membayar semuanya dahulu, bebannya besar dan dia juga menanggung risiko jika wang tidak masuk. Untuk kumpulan besar, tanya restoran semasa menempah sama ada bil boleh diasingkan.',
        ] },
        { h: '5. Serahkan pengiraan dan rekod kepada alat', p: [
          'Pembahagian berperingkat dan diskaun mudah silap jika dikira dengan tangan. Kalkulator memberi jawapan dengan cepat dan betul. Jika anda menyimpan siapa membayar berapa dalam «Halaman Saya», anda boleh melihatnya semula lain kali.',
        ] },
        { h: 'Kiraan kami: berapa banyak baki bertambah jika pembundaran lebih besar?', p: [
          'Bagi kumpulan 10 orang, kami mengira semua kos dari ¥20,000 hingga ¥60,000 dengan langkah ¥10 (tanpa diskaun, bundar ke atas). Purata baki ialah ¥45 dengan unit ¥10, ¥495 dengan ¥100, ¥2,494 dengan ¥500 dan ¥4,994 dengan ¥1,000.',
          'Bagi 20 orang, purata ¥995 dengan ¥100 dan ¥9,994 dengan ¥1,000. Secara kasar, purata baki ialah "bilangan orang × unit ÷ 2". Unit ¥1,000 memudahkan wang baki, tetapi lebihan boleh menghampiri ¥10,000, jadi tetapkan dahulu kegunaannya.'
        ] },
        { h: 'Helah kecil: jumlah berakhir 500 hanya perlu satu syiling baki', p: [
          'Jika semua membayar dengan wang kertas ¥1,000, ¥3,300 atau ¥4,300 perlukan baki ¥700: 3 syiling (satu ¥500 dan dua ¥100). ¥3,400 perlukan 2. ¥3,500 atau ¥4,500 cukup satu syiling ¥500.',
          'Bagi 10 orang, cukup sediakan 10 syiling ¥500. Jika bajet agak longgar, membundarkan kepada ¥500 wajar dipertimbangkan.'
        ] },
      ],
      tips: [
        { h: 'Mengutip tanpa tunai masih tabiat golongan minoriti', p: 'Dalam tinjauan Ateam 2022 (berumur 15 tahun ke atas, 645 jawapan), 25.4% pernah membayar tanpa tunai semasa menyerahkan wang kepada pengutip — kira-kira 1 daripada 4 orang. Cara yang paling biasa ialah pindahan individu melalui PayPay.' },
        { h: 'Keputusan sangat bergantung pada siapa yang ditanya', p: 'Dalam tinjauan 2024 terhadap pekerja SoftBank, hampir 70% membahagi bil dengan pindahan PayPay. Sebaliknya, Forbes JAPAN melaporkan bahawa «lebih 80% masih membayar tunai». Kumpulan berbeza memberi keputusan berbeza, jadi jangan anggap kumpulan anda tanpa tunai. Benarkan tunai sebagai pilihan semasa mengutip.' },
      ],
      faq: [
        { q: 'Lebih baik kutip lebih awal atau pada hari itu?', a: 'Untuk kumpulan besar, mengutip lebih awal melalui pindahan mungkin lebih mudah. Untuk kumpulan kecil, pada hari itu pun boleh. Pilih mengikut suasana acara.' },
        { q: 'Bagaimana jika ada yang tidak membayar?', a: 'Bertenang dan hubungi orang itu secara peribadi. Menunjukkan pecahan jumlah membantu.' },
        { q: 'Apakah cara paling mudah mengutip yuran?', a: 'Umumkan jumlahnya lebih awal dan kutip di kaunter masuk, atau minta mereka hantar lebih awal melalui aplikasi pembayaran. Kedua-duanya, dengan pembundaran kepada ¥100 atau seumpamanya, mengurangkan wang baki.' },
      ],
      sources: ['Ateam: tinjauan bahagi bil tanpa tunai (Jun 2022; dalam bahasa Jepun)', 'SoftBank News (29 Januari 2024; dalam bahasa Jepun)', 'Forbes JAPAN: «Lebih 80% pembahagian bil masih tunai» (dalam bahasa Jepun)', 'Curythm: menangani baki, perbandingan 4 kaedah (dalam bahasa Jepun)'],
    },
    {
      slug: 'joshi-futan',
      title: 'Membuat pegawai atasan membayar lebih pada jamuan syarikat: menentukan nisbah dengan pengganda',
      description: 'Cara menggunakan pengganda untuk menentukan berapa lebih yang dibayar oleh pegawai atasan atau senior pada jamuan syarikat, dengan contoh pengiraan dan keputusan tinjauan tentang cara jamuan syarikat dibayar.',
      lead: 'Pada jamuan syarikat, pegawai atasan dan senior sering membayar lebih. Tiada nisbah tetap; berikut beberapa cara memikirkannya.',
      sections: [
        { h: 'Tiada peraturan tetap', p: [
          'Tiada undang-undang atau peraturan yang menyatakan berapa lebih yang patut dibayar oleh pegawai atasan. Putuskan mengikut amalan syarikat dan jabatan, jumlah, dan perasaan peserta.',
        ] },
        { h: 'Pengganda memudahkan pengiraan apabila bilangan orang berubah', p: [
          '(1) Tentukan jumlah asas. (2) Untuk setiap kedudukan, tentukan berapa kali ganda jumlah asas yang dibayarnya. (3) Bahagikan kos dengan jumlah semua pengganda. Apabila bilangan orang berubah, ulang sahaja tiga langkah ini.',
          'Contoh: ¥30,000, 10 orang. 2 pengurus ×1.5, 6 kakitangan junior ×0.8, 2 penganjur ×0.5. Jumlah pengganda ialah 2×1.5 + 6×0.8 + 2×0.5 = 8.8. Jumlah asas ialah ¥30,000 ÷ 8.8 ≈ ¥3,409.',
          'Pengurus membayar kira-kira ¥5,114, junior kira-kira ¥2,727 dan penganjur kira-kira ¥1,705. Dibundarkan ke atas kepada ¥100: pengurus ¥5,200, junior ¥2,800, penganjur ¥1,800. Jumlahnya ¥10,400 + ¥16,800 + ¥3,600 = ¥30,800, iaitu ¥800 lebih.',
        ] },
        { h: 'Jangan keterlaluan dengan pengganda', p: [
          'Jika bezanya besar, jamuan itu menjadi acara yang hanya boleh dihadiri oleh yang mampu. Bermula dengan kira-kira ×1.2–1.5 untuk pengurus memudahkan pelarasan. Ini anggaran kasar, bukan peraturan.',
        ] },
        { h: 'Beritahu lebih awal', p: [
          'Terangkan sebab jumlah itu kepada pengurus mahupun junior lebih awal. Mengetahuinya semasa bil tiba menyukarkan orang membayar dengan rela.',
        ] },
        { h: 'Kiraan kami: bos bayar 1.5×, yang lain hanya jimat ¥200', p: [
          'Bagi makan malam ¥40,000 untuk 10 orang dengan 1 bos, asasnya ¥4,000 seorang. Pada 1.5× bos membayar ¥5,800 dan yang lain ¥3,800; pada 2× ¥7,300 dan ¥3,700; pada 3× ¥10,000 dan ¥3,400.',
          'Bos membayar ¥1,800 lebih, tetapi setiap orang lain hanya jimat ¥200. Dengan 5 orang jimatnya ¥300, dengan 20 orang ¥100. Dalam kumpulan besar, tambahan daripada bos lebih kepada isyarat budi daripada potongan harga, dan itu mengubah cara memintanya.'
        ] },
        { h: 'Ucapkan terima kasih atas hasilnya, bukan jumlahnya', p: [
          'Sekadar "terima kasih kerana bayar lebih" kedengaran agak formal. Ayat seperti "terima kasih kepada tuan/puan, ahli baharu hanya bayar ¥3,800 dan yang tahun kedua dapat hadir dengan selesa" lebih menyentuh.',
          'Melakukannya dalam 2 peluang juga baik: beberapa patah kata daripada penganjur di akhir majlis, kemudian mesej keesokan harinya.'
        ] },
      ],
      tips: [
        { h: 'Cara yang paling biasa membayar jamuan syarikat ialah bahagi sama rata', p: 'Dalam tinjauan Basement Ups, jamuan syarikat dibayar begini: bahagi sama rata 37%, ditanggung syarikat 27%, yang lebih tua membayar 21% (artikel yang memperkenalkannya tidak menyatakan tarikh). «Bos bayar untuk semua» bukan corak utama.' },
        { h: 'Sedikit lebih separuh mahu dibelanja oleh pegawai atasan', p: 'Dalam tinjauan Mynavi News 2017 (303 orang), 57.8% menjawab mereka mahu dibelanja oleh pegawai atasan dan 42.2% menjawab tidak. Lebih 4 daripada 10 orang tidak mengharapkannya. Walaupun pegawai atasan membayar lebih, menjaga jumlah pada tahap yang mudah untuk berkata «terima kasih» mengurangkan rasa segan.' },
      ],
      faq: [
        { q: 'Berapa kali ganda biasanya dibayar oleh pegawai atasan?', a: 'Tiada angka piawai. Ada contoh seperti ×1.2–1.5, tetapi ikutlah amalan syarikat anda.' },
        { q: 'Adakah Kanji Warikan menyokong pengganda?', a: 'Kanji Warikan membolehkan anda menetapkan diskaun penganjur dan lebihan. Ia juga memaparkan berapa kali ganda jumlah asas yang dibayar oleh orang lain.' },
        { q: 'Bagaimana meminta bos membayar lebih?', a: 'Biasanya penganjur bertanya lebih awal: "Bolehkah tuan/puan menyumbang sedikit lebih kali ini?" Mencadangkan nisbah atau jumlah memudahkan keputusan.' },
      ],
      sources: ['Financial Field: «Orang bawahan saya menjadi bos saya…» (tinjauan Basement Ups; dalam bahasa Jepun)', 'Mynavi News: «Adakah anda mahu dibelanja oleh pegawai atasan?» (2017; dalam bahasa Jepun)'],
    },
    {
      slug: 'sekai-warikan',
      title: 'Cara membahagi bil di seluruh dunia: Korea, China, Jerman dan AS',
      description: 'Di Korea yang lebih kanan membayar, di China tuan rumah, di Jerman tip bersifat sukarela dan pembundaran ke atas lazim, di AS tip ditambah. Perbezaan budaya semasa membayar, dengan sumber.',
      lead: 'Walaupun berkongsi bil perkara biasa di Jepun, tanggapan tentang «siapa yang membayar» sangat berbeza di seluruh dunia. Berguna sebelum perjalanan perniagaan, belajar di luar negara atau makan bersama kawan asing.',
      sections: [
        { h: 'Korea: biasanya yang kanan dan tuan rumah membayar, tetapi sedang berubah', p: [
          'Jamuan makan malam syarikat di Korea dipanggil «hoesik». Menurut Korea JoongAng Daily, masih lazim orang yang lebih kanan atau tuan rumah pertemuan (terutamanya dalam perniagaan) membayar untuk semua orang.',
          'Sementara itu, anak muda semakin kerap berkongsi bil. Korea Times melaporkan bahawa Gen Z cenderung membayar hanya apa yang dipesan sendiri, yang boleh terasa dingin bagi generasi lebih tua yang biasa bergilir-gilir membayar.',
        ] },
        { h: 'China: tuan rumah membayar; berkongsi untuk hubungan yang rapat', p: [
          'Di China, orang yang menjemput (tuan rumah) segera membayar tanpa melihat jumlah, menunjukkan keikhlasan. Sesetengah penjelasan menyatakan berkongsi (AA) boleh dianggap berkira, kecuali antara kawan yang sangat rapat.',
          'Antara kawan, bergilir-gilir menjamu juga lazim. Di bandar seperti Beijing dan Shanghai, anak muda memang berkongsi bil, dibantu oleh ciri bahagi bil dalam aplikasi pembayaran. Namun perbezaan mengikut bandar dan generasi besar, jadi lebih selamat tidak membuat generalisasi.',
        ] },
        { h: 'Jerman: tip bersifat sukarela; pembundaran ke atas lazim', p: [
          'Maklumat pelancongan rasmi Berlin menyatakan tip bersifat sukarela — satu adat, bukan kewajipan. Restoran biasanya tidak menambah caj perkhidmatan pada bil, jadi di restoran dan kafe biasa adatnya ialah membundarkan ke atas kepada jumlah seterusnya.',
        ] },
        { h: 'AS: tip ditambah pada harga makanan', p: [
          'Di restoran Amerika, tip ditambah pada harga makanan. Banyak tempat membolehkan anda memilih peratusan tip pada skrin pembayaran. «Gratuity» atau «service charge» mungkin sudah termasuk dalam bil, jadi semaklah.',
          'Semasa berkongsi, putuskan dahulu sama ada tip dibahagi sama rata atau mengikut apa yang dimakan setiap orang.',
        ] },
        { h: 'Kiraan kami: makan malam ¥48,000 untuk 8 orang, dibayar cara 4 negara', p: [
          'Dibahagi sama rata cara Jepun, ¥6,000 seorang. Ditambah tip 18% seperti di restoran Amerika, jumlahnya ¥56,640 atau ¥7,080 seorang; dengan 20%, ¥7,200 seorang.',
          'Jika 2 orang senior membayar 1.5 bahagian seperti yang kerap berlaku di Korea, mereka membayar ¥8,000 dan 6 yang lain ¥5,400. Jika masing-masing membayar pesanan sendiri seperti di Jerman, ia bergantung pada pesanan. Hidangan yang sama boleh berbeza lebih ¥1,000 seorang bergantung pada cara membayar.'
        ] },
        { h: 'Dengan rakan dari luar negara, putuskan dalam ayat pertama', p: [
          'Dengan orang dari budaya pembayaran berbeza, bersetuju sebaik duduk memudahkan semuanya. "Shall we split it evenly?" atau "Separate checks?" ialah cara mudah bertanya.',
          'Di negara yang mengamalkan tip, sebut awal-awal "kita bahagi termasuk tip" supaya tidak perlu mengira semula di akhir.'
        ] },
      ],
      tips: [
        { h: 'Di China, aplikasi membantu membahagi bil', p: 'Aplikasi pembayaran China mempunyai ciri bahagi bil. Menurut penjelasan, Alipay mempunyai fungsi «AA» dan WeChat mempunyai fungsi bahagi bil dalam sembang kumpulan. Aplikasi merendahkan halangan psikologi untuk berkongsi.' },
        { h: 'Walaupun dalam sebuah negara, generasi berbeza', p: 'Di Korea anak muda lebih kerap berkongsi, begitu juga di bandar-bandar China. Jangan menganggap «di negara ini begitu»; bertanya «bayar berasingan atau bersama?» ialah yang paling selamat.' },
      ],
      faq: [
        { q: 'Adakah berkongsi bil biadab di luar negara?', a: 'Bergantung pada negara dan keadaan. Di China, berkongsi dengan orang yang tidak rapat boleh dielakkan. Jika ragu, tanya dahulu adat di sana.' },
        { q: 'Bagaimana menangani tip semasa berkongsi?', a: 'Anda boleh membahaginya sama rata atau mengikut apa yang dimakan. Memutuskannya lebih awal menjadikan pembayaran lebih lancar.' },
        { q: 'Bagaimana orang Korea membahagi bil?', a: 'Kebiasaan yang lebih tua atau yang mengajak membayar masih kuat, tetapi dikatakan membahagi bil semakin biasa dalam kalangan muda. Bergantung pada hubungan, jadi bertanya ialah pilihan paling selamat.' },
      ],
      sources: ['Korea JoongAng Daily: «I’ll get it. My treat!»', 'Korea Times: Gen Z membahagi kos tepat', 'eChineseLearning: bila membayar «AA» (berkongsi bil)', 'Berlin.de: tip', 'JAL Card: tip di AS (dalam bahasa Jepun)'],
    },
    {
      slug: 'going-dutch',
      title: 'Mengapa berkongsi bil dipanggil «going Dutch»? Mitos dan apa yang diketahui',
      description: 'Asal-usul «going Dutch». Adakah cerita popular tentang hinaan daripada perang Inggeris–Belanda ada bukti? Apa kata kamus dan sumber etimologi, dengan bahasa mudah.',
      lead: 'Ungkapan bahasa Inggeris untuk berkongsi bil ialah «going Dutch». Mengapa orang Belanda?',
      sections: [
        { h: 'Maksud: setiap orang membayar bahagiannya', p: [
          '«Dutch treat» dan «going Dutch» bermaksud setiap orang membayar bahagiannya sendiri, bukannya seorang membayar untuk semua. Ia setara dengan «warikan» dalam bahasa Jepun.',
        ] },
        { h: 'Cerita popular: perang Inggeris–Belanda', p: [
          'Satu cerita yang meluas mengatakan bahawa dalam perang abad ke-17 antara England dan Belanda, orang Inggeris mengejek orang Belanda sebagai kedekut, dan dari situlah ungkapan itu lahir. Atlas Obscura, sebuah majalah web, turut memperkenalkan kemungkinan bahawa persaingan itu ialah asalnya.',
        ] },
        { h: 'Pandangan kamus: tiada bukti ditemui', p: [
          'Dictionary.com menyatakan ia tidak menemui bukti yang menyokong cerita ini. «Dutch treat» pertama kali direkodkan dalam akhbar di Missouri pada 1873, dan pandangan yang paling kukuh ialah ia ungkapan Amerika abad ke-19. Bentuk kata kerja «go Dutch» direkodkan pada 1914.',
          'Dictionary.com menjelaskan bahawa «Dutch» di sini mungkin bukan merujuk orang Belanda, tetapi «Pennsylvania Dutch» (pendatang berketurunan Jerman dan Switzerland). Sumber lain menjelaskan «Dutch» pernah digunakan dengan maksud «Jerman». Jadi malah tentang siapa yang dirujuk «Dutch», pendapat berbeza-beza.',
        ] },
        { h: 'Catatan tentang penggunaan', p: [
          'Semasa bercakap dengan orang asing, anda boleh berkata «Let’s split the bill.» tanpa perlu memikirkan asal ungkapan itu.',
        ] },
        { h: 'Contoh mesej mengutip wang dalam bahasa Inggeris', p: [
          '"It comes to 3,800 yen each. Please pay me by Friday. Cash or PayPay is fine." (Sekian seorang; bayar kepada saya sebelum Jumaat, tunai atau PayPay.)',
          'Jika penganjur mendapat diskaun, tambah sebabnya supaya tiada salah faham: "The organizers pay a little less, so it is 4,300 yen for everyone else."'
        ] },
        { h: 'Apakah bahasa Inggeris untuk pembahagian berperingkat?', p: [
          'Tiada satu perkataan untuk pembahagian yang jumlahnya berbeza bagi setiap orang. "Split it unevenly" atau "split it by ratio" sudah menyampaikan maksudnya.',
          'Menyebut berapa bahagian yang dibayar seseorang, seperti "The boss pays 1.5 shares.", jelas dan mudah difahami.'
        ] },
      ],
      tips: [
        { h: 'Ada ungkapan bahasa Inggeris lain untuk perkara yang sama', p: '«Split the bill» dan «Let’s split it» hanya bermaksud membahagi bil dan difahami oleh semua orang. Ia tidak mengandungi «Dutch», jadi anda tidak perlu bimbang tentang etimologi.' },
        { h: 'Berhati-hati dengan etimologi yang menarik', p: 'Cerita asal-usul perkataan yang menarik mudah tersebar dan sering menjadi kepercayaan umum tanpa bukti. Seperti di sini, penyunting kamus kadangkala menulis «tiada bukti». Lebih tepat untuk berkata «dikatakan ada teori bahawa…».' },
      ],
      faq: [
        { q: 'Adakah «Going Dutch» satu hinaan?', a: 'Salah satu teori asal mengatakan ungkapan ini mengejek orang Belanda, jadi sesetengah orang berhati-hati. Asal sebenar tidak diketahui, jadi «split the bill» ialah alternatif yang selamat.' },
        { q: 'Sejak bila ia digunakan?', a: 'Contoh tertua «Dutch treat» dikatakan daripada akhbar Amerika 1873, dan «go Dutch» direkodkan pada 1914.' },
        { q: 'Apakah ungkapan Inggeris paling biasa untuk berkongsi bil?', a: '"Split the bill" paling banyak digunakan. "Go Dutch" juga difahami, tetapi ada yang merasakannya agak lapuk.' },
      ],
      sources: ['Dictionary.com: going Dutch', 'Atlas Obscura: The Warlike Origins of «Going Dutch»', 'World Wide Words: Going Dutch'],
    },
    {
      slug: 'warikan-rekishi',
      title: 'Sejarah dan asal usul «warikan»: dari «kakushutsu» hingga «warikan»',
      description: 'Betapa tuanya perkataan «warikan»? Kami menjejakinya melalui tahun kemunculan pertama dalam kamus: «kakushutsu» pada akhir zaman Muromachi, «warimae» pada zaman Edo dan «warikan» pada awal era Showa.',
      lead: 'Perkataan «warikan» yang anda gunakan tanpa berfikir ialah bentuk terbaharu bagi perkataan yang berasal dari zaman Muromachi (sebelum 1573).',
      sections: [
        { h: 'Akhir zaman Muromachi: «kakushutsu»', p: [
          'Pada akhir zaman Muromachi (abad ke-16), setiap orang menyumbang sedikit wang atau barang dipanggil «kakushutsu». Ia tidak bermaksud membahagi sama rata; setiap orang memberi apa yang mampu.',
        ] },
        { h: '1737: «warimae»', p: [
          'Menurut Nihon Kokugo Daijiten, contoh tertua «warimae», yang bermaksud bahagian yang sama, ialah 1737 — pertengahan zaman Edo. «Warimae» ialah bahagian yang ditetapkan bagi setiap orang apabila wang dikutip atau diagihkan.',
        ] },
        { h: '1867: «warimae kanjo»; 1925: «warikan»', p: [
          'Contoh tertua «warimae kanjo» dikatakan 1867 (tahun-tahun akhir zaman Edo). Bentuk ringkas «warikan» dikatakan 1925 (akhir era Taisho). Tulisan «割り勘» dikatakan tersebar pada awal era Showa.',
        ] },
        { h: '«Warikan» hari ini berasal sekitar 100 tahun lalu', p: [
          'Perkataan «warikan» boleh dijejaki kepada rekod berusia sekitar 100 tahun. Namun, tahun kemunculan pertama dalam kamus ialah «contoh tertua yang disahkan», belum tentu tahun perkataan itu mula digunakan. Mungkin ia sudah digunakan lebih awal.',
        ] },
        { h: 'Mengira tahun: berapa lama perkataan ini memendek', p: [
          'Jika contoh terawal dalam kamus disusun, dari "warimae" (1737) ke "warimae kanjo" (1867) mengambil 130 tahun, kemudian 58 tahun hingga "warikan" (1925). Pada 2026, "warikan" berusia 101 tahun dalam rekod.',
          'Kelihatan perkataan panjang menjadi pendek kerana kerap digunakan. Kini ia juga sering ditulis dalam katakana.'
        ] },
        { h: 'Perkataan lain untuk warikan dan bila menggunakannya', p: [
          'Untuk sama rata, "kinto-wari" atau "atama-wari"; untuk bayar apa yang dimakan sahaja, "jippi seisan" atau "kakuji barai"; untuk jumlah berbeza mengikut peranan, "keisha warikan". Perkataan yang tepat mengelakkan salah faham.',
          'Dalam mesej kutipan, "warikan" sahaja biasanya difahami sebagai "sama rata". Jika jumlahnya berbeza, tulis "pembahagian berperingkat" dari awal.'
        ] },
      ],
      tips: [
        { h: 'Teori bahawa ia berasal daripada «membahagi bil» tidak dapat disahkan', p: 'Sering ditemui penjelasan bahawa «warikan berasal daripada “membahagi bil”», tetapi dalam skop yang kami semak, kami tidak menemui kenyataan yang menyokongnya secara langsung. Kamus menyebutnya singkatan «warimae kanjo».' },
        { h: 'Sejak zaman Edo ada beberapa perkataan untuk idea yang sama', p: 'Makna yang sama diungkapkan dengan «kakushutsu», «warimae» dan «warimae kanjo», dengan sedikit perubahan mengikut zaman. Pembahagian berperingkat masa kini boleh dilihat sebagai bentuk baharu yang menambah perbezaan kedudukan pada idea membahagi sama rata.' },
      ],
      faq: [
        { q: 'Adakah berkongsi bil adat yang khusus untuk Jepun?', a: 'Tidak. Bahasa Inggeris ada «going Dutch» dan «split the bill». Namun siapa yang membayar berbeza mengikut negara.' },
        { q: 'Apakah maksud «kan» dalam «warikan»?', a: 'Kamus menyatakan ia bentuk ringkas «warimae kanjo», dan «kan» dianggap daripada «kanjo» (bil).' },
        { q: 'Apakah perkataan lain yang bermaksud warikan?', a: '"Kinto-wari", "atama-wari", "kakuji barai", "jippi seisan" dan "keisha warikan" biasa digunakan. Memilih perkataan mengikut kaedah mengelakkan kekeliruan semasa mengutip.' },
      ],
      sources: ['MoneyForward: asal-usul perkataan «warikan» (menyatakan tahun kemunculan pertama daripada Nihon Kokugo Daijiten; dalam bahasa Jepun)'],
    },
    {
      slug: 'nomanai-hito',
      title: 'Bagaimana yang tidak minum patut membayar: sama, kurang atau bil berasingan',
      description: 'Tiga cara bagi yang tidak minum membayar pada majlis yang ada alkohol, beserta kebaikan dan keburukan. Dalam satu tinjauan, lebih 30% tidak berpuas hati dengan cara pembayaran jamuan syarikat.',
      lead: 'Adilkah jika yang minum dan yang tidak minum membayar sama? Topik yang sering menyukarkan penganjur.',
      sections: [
        { h: 'Tiga cara', p: [
          '(1) Semua membayar sama. Paling mudah, tetapi yang tidak minum sering tidak puas hati. (2) Yang tidak minum membayar sedikit kurang. Diskaun ¥500–1,000 lazim. (3) Minuman dalam bil berasingan. Adil kerana setiap orang membayar apa yang diminum, tetapi lebih leceh.',
        ] },
        { h: 'Contoh untuk (2)', p: [
          'Contoh: set minum sepuas-puasnya ¥5,000 untuk 12 orang (9 minum, 3 tidak). 3 orang yang tidak minum mendapat diskaun ¥1,000. Mereka membayar jumlah ¥3,000 lebih sedikit, dan 9 orang yang minum berkongsi perbezaan itu. ¥3,000 ÷ 9 ≈ ¥333, jadi peminum membayar ¥5,333, dibundarkan ke atas kepada ¥5,400. Yang tidak minum membayar ¥4,000.',
          'Jumlahnya ¥5,400 × 9 + ¥4,000 × 3 = ¥60,600, iaitu ¥600 lebih daripada kos ¥60,000.',
        ] },
        { h: 'Putuskan dahulu dan tulis dalam jemputan', p: [
          'Jika selepas majlis seseorang berkata «yang minum patut bayar lebih», akan berlaku pertengkaran. Jika jemputan mengandungi satu baris — «yang tidak minum diskaun ¥1,000» — peserta boleh memilih sendiri.',
        ] },
        { h: 'Jangan memaksa sesiapa minum', p: [
          'Ada banyak sebab untuk tidak minum: keadaan badan, memandu, kesihatan. Walaupun tidak bertanya sebabnya, menawarkan pilihan yang «lebih murah» membantu yang tidak minum menyertai dengan selesa.',
        ] },
        { h: 'Kiraan kami: yang tidak minum diberi diskaun 30% atau separuh harga', p: [
          'Bagi makan malam ¥50,000 untuk 10 orang, dibundarkan kepada ¥100: dengan 1 orang yang tidak minum pada diskaun 30%, yang minum membayar ¥5,200 dan dia ¥3,600. Dengan 2 orang, ¥5,400 dan ¥3,700; dengan 3, ¥5,600 dan ¥3,900.',
          'Separuh harga dengan 2 orang yang tidak minum bermakna ¥5,600 untuk yang minum dan ¥2,800 untuk mereka; dengan 3, ¥5,900 dan ¥2,900. Jika yang tidak minum 3 orang atau lebih, diskaun 30% dan bukannya separuh mengekalkan tambahan yang minum sekitar ¥600 seorang.'
        ] },
        { h: 'Satu baris untuk mesej makluman', p: [
          '"Yang tidak minum membayar ¥3,600 (bahagian minuman sepuasnya ditolak)." Menulis jumlah dan sebabnya bersama memastikan tiada siapa perlu membangkitkan perkara itu sendiri.',
          'Setiap orang ada sebab sendiri untuk tidak minum. Cukup tulis "yang tidak minum" supaya boleh memilih tanpa menjelaskan.'
        ] },
      ],
      tips: [
        { h: 'Lebih 30% tidak berpuas hati dengan pembayaran di majlis minum', p: 'Dalam tinjauan pring 2018, lebih 30% orang tidak berpuas hati dengan cara pembayaran jamuan syarikat, dan masalah seperti orang pulang tanpa membayar dilaporkan.' },
        { h: 'Rasa tidak puas hati tentang «sama untuk yang tidak minum» masih kedengaran', p: 'Artikel Mynavi News 2026 juga memperkenalkan rasa tidak puas hati kerana yang tidak minum membayar sama seperti yang minum, serta suara yang tidak dapat menerimanya sebagai «sambungan kerja» (peratusan tidak dapat disahkan daripada artikel). Tentang jamuan di China pun ditunjukkan bahawa membahagi sama rata tidak adil kerana penggunaan alkohol dan rokok yang tinggi. Ini kebimbangan yang merentasi sempadan.' },
      ],
      faq: [
        { q: 'Bagaimana melayan yang hanya minum minuman tanpa alkohol?', a: 'Pada set minum sepuas-puasnya, ada contoh yang hanya minum tanpa alkohol membayar sedikit kurang. Penganjur menentukan bezanya dan menulisnya dalam jemputan.' },
        { q: 'Bagaimana jika penganjur yang paling banyak minum?', a: 'Pertimbangkan diskaun penganjur berasingan daripada perbezaan banyaknya minum. Menulis kedua-duanya dalam jemputan menjadikannya lebih mudah diterima.' },
        { q: 'Adakah yang tidak minum membayar sama dalam pakej minuman sepuasnya?', a: 'Banyak restoran mengenakan pakej kepada semua orang, jadi selalunya sama. Jika terasa kurang adil, yang lain boleh menanggung sedikit demi sedikit bahagian yang tidak minum.' },
      ],
      sources: ['Mynavi News (7 November 2026; dalam bahasa Jepun)', 'pring: tinjauan pembayaran jamuan syarikat (2018; dalam bahasa Jepun)', 'eChineseLearning: bila membayar «AA» (berkongsi bil)'],
    },
    {
      slug: 'jun-arukoru',
      title: 'Mengira minuman dalam «alkohol tulen»: 500 ml bir kira-kira 20 g, bagaimana dengan sekaleng chuhai?',
      description: 'Satu minuman tidak selalunya sama dengan satu minuman. Kementerian Kesihatan, Buruh dan Kebajikan Jepun mengira alkohol dalam gram alkohol tulen. Lihat formula dan contoh untuk bir, chuhai dan sake.',
      lead: 'Kerajaan tidak mengira minuman dalam gelas, tetapi dalam gram alkohol tulen. Inilah pengiraan yang jarang diketahui.',
      sections: [
        { h: 'Apakah «alkohol tulen»?', p: [
          'Panduan Kementerian Kesihatan, Buruh dan Kebajikan tentang minum dengan mengambil kira kesihatan menyatakan bahawa penting untuk memberi perhatian kepada jumlah alkohol tulen dalam minuman dan menetapkan had sendiri.',
          'Formulanya: isi padu (ml) × kandungan alkohol (%) ÷ 100 × 0.8. Angka 0.8 ialah ketumpatan alkohol.',
        ] },
        { h: 'Mari mengira', p: [
          '500 ml bir 5% ialah 500 × 5 ÷ 100 × 0.8 = 20 g. Panduan itu memberi nilai yang sama sebagai contoh.',
          'Dengan formula yang sama, tin chuhai 350 ml 7% kira-kira 19.6 g, tin 500 ml 7% ialah 28 g dan satu go (180 ml) sake 15% kira-kira 21.6 g. Ini nilai yang dikira dengan formula; kandungan berbeza mengikut produk, jadi semak label.',
        ] },
        { h: 'Panduan kementerian', p: [
          'Panduan itu menyatakan bahawa purata pengambilan harian alkohol tulen 40 g atau lebih bagi lelaki, atau 20 g atau lebih bagi wanita, meningkatkan risiko penyakit berkaitan gaya hidup.',
          'Ini bukan garis «setakat ini selamat» dan tidak menunjukkan toleransi peribadi. Kesannya berbeza mengikut umur, jantina dan keadaan badan.',
        ] },
        { h: 'Apa yang perlu diingat oleh penganjur', p: [
          'Pelan asas kebangsaan Jepun meminta supaya orang yang biasanya tidak minum tidak didesak untuk minum.',
          'Gangguan berkaitan alkohol boleh berlaku tanpa niat, dan memaksa minum telah menyebabkan keracunan alkohol akut malah kematian. Bertanya tentang minuman tanpa alkohol dahulu menenangkan yang tidak minum, dan itu sebahagian daripada tugas penganjur.',
        ] },
        { h: 'Jadual pantas: berapa gram dalam satu minuman?', p: [
          'Dengan isipadu dan kekuatan yang diandaikan serta rumus "ml × kekuatan × 0.8": bir draf sederhana (350 ml, 5%) 14.0 g, highball atau lemon sour (350 ml, 7%) 19.6 g, satu go sake (180 ml, 15%) 21.6 g, segelas wain (120 ml, 12%) 11.5 g.',
          'Isipadu dan kekuatan berbeza mengikut tempat, jadi ini angka anggaran. Namun, bir dan sour sudah berbeza 1.4 kali.'
        ] },
        { h: 'Pada gelas keberapa mencapai 20 g?', p: [
          'Dengan 20 g sebagai garis, itu kira-kira 1.4 bir sederhana, lebih kurang 1 highball atau sour, dan sake melepasinya dalam satu go sahaja.',
          'Tiga atau empat minuman dalam pakej minuman sepuasnya 2 jam menjadi sekitar 40 g, apa pun minumannya. Ia membantu jika penganjur memudahkan pesanan minuman tanpa alkohol.'
        ] },
      ],
      tips: [
        { h: '«Satu minuman» boleh mengandungi 1.4 kali ganda lebih banyak', p: 'Pada 500 ml yang sama, bir 5% ialah 20 g dan chuhai 7% ialah 28 g. Memandangkan 28 ÷ 20 = 1.4, alkoholnya 1.4 kali ganda lebih banyak. Pada majlis minum sepuas-puasnya, melihat kandungan dan bukan bilangan gelas membantu mengelakkan berlebihan.' },
        { h: 'Angka «0.8» berkaitan dengan berat', p: 'Angka 0.8 dalam formula ialah ketumpatan alkohol (beratnya berbanding air dengan isi padu yang sama). Gram mengukur berat alkohol, pengiraan yang berbeza daripada mililiter yang anda minum.' },
      ],
      faq: [
        { q: 'Bagaimana mengira alkohol tulen?', a: 'Isi padu (ml) × kandungan (%) ÷ 100 × 0.8. Contohnya, 500 ml bir 5% ialah 20 g.' },
        { q: 'Adakah 40 g untuk lelaki dan 20 g untuk wanita jumlah yang selamat?', a: 'Tidak. Itu purata harian yang apabila dicapai atau dilebihi, risiko penyakit berkaitan gaya hidup dikatakan meningkat. Ia bukan jumlah yang selamat dan bukan toleransi peribadi.' },
        { q: 'Apa yang perlu dilakukan jika ada yang tidak minum di majlis?', a: 'Jangan mendesaknya minum dan sediakan minuman tanpa alkohol. Kesannya berbeza mengikut keadaan badan, jadi jangan memaksa sesiapa.' },
        { q: 'Berapa alkohol tulen dalam satu highball?', a: 'Pada 350 ml dan 7%, kira-kira 19.6 g. Ia berubah mengikut saiz gelas dan kekuatan, jadi anggap sebagai anggaran.' },
      ],
      sources: ['Kementerian Kesihatan, Buruh dan Kebajikan: panduan minum dengan mengambil kira kesihatan (dalam bahasa Jepun)'],
    },
    {
      slug: 'kousei-haibun',
      title: 'Cara mengagih apa yang tidak boleh dibahagi tepat: kaedah D’Hondt pilihan raya untuk hadiah',
      description: 'Mengagih hadiah atau wang mengikut saiz kumpulan hampir tidak pernah tepat. Kami mencuba kaedah D’Hondt dan baki terbesar yang digunakan untuk mengagih kerusi dalam pilihan raya.',
      lead: 'Anda mahu mengagih 10 hadiah bingo kepada tiga jabatan yang berbeza saiz. Cara kerusi diagihkan dalam pilihan raya boleh membantu.',
      sections: [
        { h: 'Pilihan raya juga ada masalah «tidak boleh dibahagi tepat»', p: [
          'Dalam perwakilan berkadar, kerusi diberi mengikut undi, tetapi angka hampir tidak pernah tepat. Oleh itu, kaedah pengiraan yang tetap digunakan.',
          'Dewan Perwakilan dan Dewan Penasihat Jepun menggunakan kaedah D’Hondt untuk kerusi berkadar.',
        ] },
        { h: 'Cara D’Hondt berfungsi', p: [
          'Bahagikan jumlah setiap kumpulan dengan 1, 2, 3 dan seterusnya, lalu beri kerusi kepada hasil (hasil bahagi) terbesar sehingga habis.',
          'Dalam satu contoh pilihan raya, mengagih 6 kerusi kepada empat parti dengan 10,000, 4,500, 3,000 dan 1,000 undi menghasilkan 4, 1, 1 dan 0 kerusi.',
        ] },
        { h: 'Mengagih 10 hadiah', p: [
          'Katakan jabatan A ada 12 orang, B 7 dan C 3 (jumlah 22), dan ada 10 hadiah. Dengan D’Hondt, A mendapat 6, B mendapat 3 dan C mendapat 1.',
          'Dengan kaedah baki terbesar, bahagi dengan bilangan orang bagi setiap hadiah (22 ÷ 10 = 2.2), agihkan nombor bulatnya, kemudian beri baki kepada baki terbesar. Dalam contoh ini hasilnya juga 6 untuk A, 3 untuk B dan 1 untuk C.',
        ] },
        { h: 'Kaedah boleh mengubah keputusan', p: [
          'Kaedah baki terbesar terkenal dengan kesan yang pelik: menambah jumlah boleh mengurangkan bahagian sesuatu kumpulan («paradoks Alabama»).',
          'Putuskan dan umumkan kaedah sebelum mengagih, maka tiada pertikaian kemudian.',
        ] },
        { h: 'Kiraan kami: 5 hadiah untuk pasukan 6, 3 dan 1 orang', p: [
          'Dengan kaedah D’Hondt, pasukan 6 orang mendapat 4, pasukan 3 orang 1, dan pasukan 1 orang 0. Dengan kaedah baki terbesar hasilnya 3, 2 dan 0. Dengan bilangan orang yang sama, bahagian pasukan tengah berubah mengikut kaedah.',
          'D’Hondt sedikit memihak kepada pasukan besar. Bersetuju tentang kaedah lebih awal mengurangkan rungutan terhadap keputusan.'
        ] },
        { h: 'Kiraan kami: membahagi baki ¥900 kepada 3 jabatan', p: [
          'Bagi jabatan berisi 12, 7 dan 3 orang, kami membahagi sembilan syiling ¥100 mengikut bilangan orang. D’Hondt dan baki terbesar sama-sama memberi ¥500, ¥300 dan ¥100.',
          'Membahagi secara berkadar begini lebih meyakinkan jabatan kecil daripada sekadar "baki untuk sesi kedua pasukan besar".'
        ] },
      ],
      tips: [
        { h: 'D’Hondt dinamakan sempena seorang sarjana Belgium', p: 'Kaedah ini dinamakan sempena ahli undang-undang Belgium Victor D’Hondt. Beliau dikatakan mencadangkannya pada 1899 dan tahun berikutnya ia digunakan dalam pilihan raya dewan rendah Belgium.' },
        { h: 'Boleh juga digunakan untuk wang berlebihan', p: 'Apabila beberapa penganjur berkongsi lebihan daripada pembundaran ke atas kepada ¥100, idea yang sama terpakai. Anggap bahagian beban setiap orang seperti «undi», maka anda mempunyai cara pembahagian yang beralasan.' },
      ],
      faq: [
        { q: 'Apakah kaedah D’Hondt?', a: 'Bahagikan jumlah setiap kumpulan dengan 1, 2, 3 … lalu beri kepada hasil terbesar. Ia digunakan dalam pilihan raya perwakilan berkadar di Jepun.' },
        { q: 'Apa bezanya dengan kaedah baki terbesar?', a: 'Baki terbesar membahagi dengan kuota piawai, mengagih nombor bulatnya, kemudian memberi baki kepada baki terbesar. Hasilnya boleh sama atau berbeza.' },
        { q: 'Apa yang dibuat jika bil tidak terbahagi sama rata?', a: 'Biasanya dibundarkan kepada ¥100 atau seumpamanya, kemudian ditetapkan kegunaan baki. Jika baki dibahagi kepada beberapa kumpulan, D’Hondt dan kaedah serupa boleh digunakan.' },
      ],
      sources: ['Suruhanjaya Pilihan Raya Wilayah Shimane: pengagihan kerusi dengan kaedah D’Hondt (dalam bahasa Jepun)', 'Seijiyama: kaedah D’Hondt untuk kerusi berkadar (dalam bahasa Jepun)', 'All About: cara kerusi berkadar diagihkan (dalam bahasa Jepun)'],
    },
    {
      slug: 'kaihi-takasugi',
      title: 'Cara menyemak sama ada bayaran anda terlalu tinggi: gandaan harga asas, angka tinjauan dan apa yang ditulis dalam jemputan',
      description: 'Satu cara menyemak sama ada bayaran terlalu tinggi dengan bertanya «berapa kali ganda harga asas?», dengan contoh pengiraan. Juga tinjauan jamuan syarikat dan apa yang perlu ada dalam jemputan anda.',
      lead: 'Apabila penganjur menambah lebihan atau diskaun, jumlah yang dibayar oleh orang lain naik sedikit. Berikut cara menyemak dengan angka sama ada ia sudah keterlaluan.',
      sections: [
        { h: 'Nilai «terlalu tinggi» daripada nisbahnya dengan harga asas', p: [
          'Di sini, jumlah kos dibahagi jumlah bilangan orang dipanggil «harga asas». Dengan melihat berapa kali ganda harga asas yang dibayar setiap tetamu, kadar tambahan kelihatan sekilas pandang.',
          'Kanji Warikan memaparkan nota apabila gandaan ini mencapai 1.2 atau lebih. Ini panduan yang kami tetapkan sendiri, bukan piawaian undang-undang atau berasaskan tinjauan.',
        ] },
        { h: 'Contoh: ¥30,000, 10 orang, dengan lebihan yang berubah', p: [
          'Untuk ¥30,000 dan 10 orang (1 penganjur), harga asasnya ¥30,000 ÷ 10 = ¥3,000. Jika penganjur tidak membayar dan lebihan ialah ¥0, ¥3,000 atau ¥6,000, setiap tetamu membayar ¥3,400, ¥3,700 atau ¥4,000 (dibundarkan ke atas kepada ¥100).',
          'Gandaannya ialah 3,400 ÷ 3,000 ≈ 1.13, 3,700 ÷ 3,000 ≈ 1.23 dan 4,000 ÷ 3,000 ≈ 1.33. Walaupun lebihan sifar, penganjur tidak membayar menaikkan jumlah orang lain kepada kira-kira 1.13 kali ganda.',
        ] },
        { h: 'Angka tinjauan juga membantu', p: [
          'Dalam tinjauan pring 2018, bayaran «yang dikehendaki» purata untuk jamuan syarikat ialah ¥2,636 bagi pekerja biasa dan ¥16,186 bagi ketua jabatan ke atas. Tinjauan itu juga menunjukkan jurang besar dengan apa yang sebenarnya dibayar.',
          'Dilaporkan juga bahawa lebih 30% tidak berpuas hati dengan cara pembayaran jamuan syarikat. Namun tinjauan ini berusia sekitar lapan tahun dan bergantung pada jenis acara. Ia tidak menunjukkan harga biasa hari ini, jadi anggaplah sebagai satu rujukan antara banyak.',
        ] },
        { h: 'Tulis pecahan dalam jemputan', p: [
          'Jika hanya mendengar jumlahnya, ia terasa mahal. Menambah satu baris tentang diskaun penganjur atau untuk apa lebihan digunakan menjadikannya lebih mudah diterima.',
          '«Mesej untuk peserta» dalam Kanji Warikan (versi Jepun) menulis secara automatik diskaun penganjur, unit pembundaran dan berapa banyak lebih daripada kos yang dikutip.',
        ] },
        { h: 'Kiraan kami: keuntungan tertinggi yang kekal dalam 1.2×', p: [
          'Dengan 1 penganjur tanpa diskaun, kami mencari keuntungan terbesar yang membuat yang lain membayar paling banyak 1.2 kali jumlah asas: ¥6,000 bagi ¥30,000 dan 10 orang, ¥4,000 bagi ¥20,000 dan 5, ¥10,000 bagi ¥50,000 dan 10, serta ¥20,000 bagi ¥100,000 dan 20.',
          'Setiap kali hasilnya tepat 20% daripada kos. "Keuntungan penganjur sehingga 20% daripada kos" ialah panduan praktikal untuk menetapkan yuran.'
        ] },
        { h: 'Cara menulis supaya tiada yang kata "awak ambil terlalu banyak"', p: [
          'Tambahkan pecahannya dalam kurungan: "Yuran ¥3,300 (restoran ¥30,000 + ¥3,000 untuk penat lelah penganjur, dibahagi 10)".',
          'Menyebutnya dari awal jauh lebih selesa bagi semua daripada baki yang diketahui kemudian.'
        ] },
      ],
      tips: [
        { h: 'Lebihan yang sama lebih berat jika orang lebih sedikit', p: 'Membahagi lebihan ¥3,000 kepada 9 tetamu ialah kira-kira ¥333 seorang, tetapi kepada 4 orang ialah ¥750. Pada majlis kecil, lebihan yang sama menghasilkan gandaan lebih besar; jadi lihat gandaan dahulu.' },
        { h: 'Gandaan ialah tanda «berhati-hati», bukan larangan', p: 'Melebihi 1.2 kali ganda tidak bermakna tidak boleh. Jika anda sudah menerangkan sebabnya dan semua bersetuju, tidak mengapa. Yang penting ialah menerangkan sebelum mengutip.' },
      ],
      faq: [
        { q: 'Sehingga gandaan berapa masih boleh diterima?', a: 'Tiada piawaian tetap. Kanji Warikan memaparkan nota dari 1.2, tetapi itu hanya panduan. Yang penting ialah menerangkan sebabnya lebih awal.' },
        { q: 'Apakah harga asas?', a: 'Jumlah kos dibahagi jumlah bilangan orang. Kanji Warikan membundarkannya ke atas kepada unit seperti ¥100 dan menggunakannya untuk mengira gandaan.' },
        { q: 'Berapa lebihan yang biasa?', a: 'Tiada nilai tetap. Kira dahulu dengan lebihan ¥0, kemudian lihat berapa kali ganda harga asas tambahan itu.' },
        { q: 'Berapa yang boleh diambil penganjur untuk penat lelahnya?', a: 'Tiada peraturan. Menurut kiraan laman ini, supaya yang lain membayar paling banyak 1.2 kali jumlah asas, had atas keuntungan ialah 20% daripada kos.' },
      ],
      sources: ['Laporan tinjauan majlis minum syarikat (pring, 2018, melalui @Press; dalam bahasa Jepun)'],
    },
  ],
};

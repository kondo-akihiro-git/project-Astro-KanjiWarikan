import type { LangPack } from '../types';
import { demoNums } from './util';

const n = demoNums('id');

/** Bahasa Indonesia. Data dibatasi pada apa yang dikatakan sumber yang dikutip; contoh memakai yen (¥) dan dibulatkan ke atas ke ¥100. */
export const PACK: LangPack = {
  ui: {
    brand: 'Kanji Warikan', crumbHome: 'Kanji Warikan', crumbCol: 'Artikel', crumbLabel: 'Jejak navigasi',
    tips: 'Perlu diketahui', faq: 'Pertanyaan umum', src: 'Sumber', more: 'Artikel terkait', use: 'Buka kalkulator', all: 'Semua artikel', read: 'Baca artikel',
    checked: (d) => `Diperiksa pada ${d}. Angka dan aturan dapat berubah. Untuk urusan pajak atau hukum, periksa juga dengan ahli atau sumber resmi. Diagram dibuat khusus untuk situs ini.`,
    idxTitle: 'Panduan untuk penyelenggara acara', idxDesc: 'Panduan untuk penyelenggara: patungan bertingkat, pengali untuk atasan, cara membayar di berbagai negara, asal-usul «going Dutch», dan lainnya. Lengkap dengan sumber.',
    idxLead: 'Sumber dicantumkan di akhir setiap artikel. Isinya contoh, bukan aturan: putuskan bersama kelompok Anda. Contoh memakai yen Jepang (¥) karena situs ini berawal dari Jepang.',
    faqTitle: 'Pertanyaan umum: patungan dan menagih uang', faqDesc: 'Jawaban atas pertanyaan umum tentang patungan, menagih uang, dan pembulatan, serta cara memakai Kanji Warikan. Sumber ada di setiap artikel.',
    faqLead: 'Pertanyaan umum penyelenggara tentang patungan dan menagih uang. Rinciannya ada di setiap artikel.', faqTool: 'Tentang alat ini', faqBy: 'Pertanyaan dari tiap artikel',
    related: 'Terkait', footer: 'Artikel dan pertanyaan umum',
  },
  toolFaq: [
    { q: 'Apakah Kanji Warikan gratis?', a: 'Ya, gratis.' },
    { q: 'Apa yang bisa dihitung?', a: 'Alat ini menghitung patungan bertingkat, yaitu setiap orang membayar jumlah yang berbeda. Alat ini mendukung diskon untuk penyelenggara dan pembulatan ke atas ke satuan yang Anda pilih.' },
    { q: 'Bolehkah hasilnya dipakai apa adanya?', a: 'Itu hanya satu contoh cara membagi. Sepakati bersama kelompok soal diskon dan soal apa yang dilakukan dengan uang yang lebih.' },
  ],
  links: [['keisha-warikan', 'Cara patungan bertingkat'], ['kanji-shukin-tips', 'Lima tips menagih uang'], ['kaihi-takasugi', 'Cara mengecek iuran terlalu mahal atau tidak'], ['sekai-warikan', 'Cara membayar di dunia']],
  dict: {
    warnMore: 'Cara mengecek iuran terlalu mahal atau tidak',
    nav: { guide: 'Cara pakai', calc: 'Cara kerja' },
    guidePage: {
      title: 'Cara pakai | Kanji Warikan', description: 'Panduan langkah demi langkah kalkulator untuk penyelenggara, dijelaskan pada layar sebenarnya.',
      h1: 'Cara pakai', lead: 'Kotak merah menunjukkan di mana setiap langkah berlaku. Ketuk bagian mana pun atau tekan «Berikutnya» untuk melihat semuanya.',
      pins: ['Masukkan total biaya. «Bulatkan ke» menentukan satuan pembulatan jumlah.', 'Atur jumlah orang (termasuk penyelenggara) dan jumlah penyelenggara dengan + dan −.', 'Pilih kelebihan yang diinginkan penyelenggara: per penyelenggara atau untuk semua penyelenggara sekaligus.', 'Pilih diskon penyelenggara: 30%, setengah, gratis, atau persen berapa pun. Ketuk lagi untuk menghapus.', 'Tekan «Hitung» untuk melihat hasilnya.', 'Lihat berapa yang dibayar tiap tamu dan penyelenggara, total terkumpul, dan kelebihannya. Jumlah yang tinggi menampilkan peringatan kecil.'],
      tryIt: 'Buka kalkulator', done: '✓ Itulah semua langkahnya', nav: ['Langkah ', '◀ Kembali', 'Berikutnya ▶'],
    },
    calcPage: {
      title: 'Cara kerja | Kanji Warikan', description: 'Cara Kanji Warikan menentukan bagian tiap orang, dijelaskan dengan diagram dan contoh.',
      h1: 'Cara kerja', lead: 'Kami mencari jumlah per tamu yang paling kecil yang tetap mengumpulkan uang yang dibutuhkan.',
      stepsH: 'Empat langkah',
      steps: ['Tentukan jumlah yang dibutuhkan\nbiaya + kelebihan yang diinginkan', 'Naikkan jumlah tamu\nsatu satuan pembulatan setiap kali', 'Cari jumlah penyelenggara\njumlah tamu × (1 − diskon)\ndibulatkan ke bawah', 'Pakai jumlah tamu pertama\nyang terkumpul cukup'],
      legend: { cost: 'Biaya', profit: 'Kelebihan', guest: 'Jumlah tamu', org: 'Jumlah penyelenggara' },
      exH: 'Contoh', exIntro: `Biaya ${n.E}, 10 orang (1 penyelenggara), penyelenggara gratis, kelebihan ${n.P}`,
      barCaption: 'Total terkumpul = biaya + kelebihan',
      exRows: [`Dibutuhkan: ${n.E} + ${n.P} = ${n.need}`, `9 tamu × ${n.prev} = ${n.prevSum} → kurang`, `9 tamu × ${n.g} = ${n.gSum} → cukup!`, `Penyelenggara membayar ${n.f(0)}. Kelebihan = ${n.gSum} − ${n.E} = ${n.profit}`],
      noteH: 'Perlu diketahui', notes: ['Biaya tidak akan pernah kurang.', 'Karena jumlahnya dibulatkan ke satuan yang dipilih, kelebihannya bisa sedikit lebih besar dari yang Anda masukkan.'],
    },
  },
  fig: {
    keisha: ['Diagram batang 10 orang: 2 penyelenggara membayar ¥1.700 masing-masing, 8 orang lainnya ¥3.400 masing-masing.', '¥30.000 untuk 10 orang, 2 penyelenggara setengah harga (dibulatkan ke atas ke ¥100).', 'Jumlah per orang (¥30.000 / 10 orang)', 'Pny.', '2 penyelenggara = setengah / 8 lainnya = sama'],
    shukin: ['Membagi ¥10.000 untuk 3 orang: dibulatkan ke bawah jadi ¥3.333 (kurang ¥1); dibulatkan ke atas jadi ¥3.334 (lebih ¥2).', '¥10.000 ÷ 3 = ¥3.333,33… Putuskan lebih dulu cara menangani pecahan.', '¥10.000 ÷ 3 orang: pecahannya', 'Bulatkan ke bawah', '¥3.333 × 3', '= ¥9.999 (kurang ¥1)', '→ penyelenggara menalangi ¥1', 'Bulatkan ke atas', '¥3.334 × 3', '= ¥10.002 (lebih ¥2)', '→ disimpan / untuk lain kali'],
    joshi: ['Survei cara membayar acara kantor: dibagi rata 37%, ditanggung perusahaan 27%, yang lebih tua membayar 21%.', 'Cara membayar acara kantor (survei Basement Ups; artikelnya tidak mencantumkan tanggal).', 'Bagaimana acara kantor dibayar?', 'Dibagi rata', 'Ditanggung perusahaan', 'Yang lebih tua membayar'],
    world: ['Cara empat negara menangani tagihan. Korea: yang lebih senior biasanya membayar. Tiongkok: tuan rumah membayar. Jerman: tip bersifat sukarela, pembulatan ke atas lazim. AS: tip ditambahkan.', 'Berbeda menurut negara, generasi, dan situasi. Ini hanya kecenderungan.', 'Korea', 'Yang senior / tuan rumah membayar', 'Anak muda lebih sering patungan', 'Tiongkok', 'Biasanya tuan rumah membayar', 'Patungan: antarteman dekat', 'Jerman', 'Tip bersifat sukarela', 'Pembulatan ke atas lazim', 'AS', 'Tip ditambahkan ke tagihan', 'Periksa apakah sudah termasuk'],
    dutch: ['Dua teori dibandingkan. Tidak ditemukan bukti untuk teori hinaan dari perang Inggris–Belanda; asal dari bahasa gaul Amerika abad ke-19 dianggap lebih mungkin.', '«Dutch treat» pertama tercatat tahun 1873 dan «go Dutch» tahun 1914.', 'Cerita populer', 'Hinaan dari', 'perang Inggris–Belanda', '→ tidak ada bukti', 'Pandangan yang lebih mungkin', 'Bahasa gaul Amerika abad ke-19', 'Pertama muncul di koran 1873', '→ arti «Dutch» masih diperdebatkan'],
    history: ['Lini masa: «kakushutsu» pada akhir zaman Muromachi, «warimae» tahun 1737, «warimae kanjo» tahun 1867, «warikan» tahun 1925.', 'Tahun-tahun itu adalah contoh tertua yang terkonfirmasi dalam kamus besar Jepang, belum tentu saat kata itu mulai dipakai.', 'abad ke-16', 'kakushutsu', '1737', 'warimae', '1867', 'warimae kanjo', '1925', 'warikan', '«Warikan» adalah singkatan dari «warimae kanjo»'],
    nomanai: ['Tiga cara: semua membayar sama, yang tidak minum membayar sedikit lebih murah, atau minuman ditagih terpisah.', 'Tidak ada satu jawaban yang benar. Putuskan lebih dulu dan tulis di undangan.', 'Sama untuk semua', 'Mudah', 'tetapi bisa menimbulkan keluhan', 'Lebih murah bagi yang tidak minum', 'Potongan ¥500–1.000', 'Beri tahu sebelumnya', 'Minuman terpisah', 'Bayar sesuai yang diminum', 'Lebih repot'],
    alcohol: ['Contoh alkohol murni: 500 ml bir 5% adalah 20 g, 350 ml chuhai 7% adalah 19,6 g, 500 ml chuhai 7% adalah 28 g, dan satu go (180 ml) sake 15% adalah 21,6 g.', 'Rumus: volume (ml) × kadar alkohol ÷ 100 × 0,8. Kadarnya berbeda menurut produk.', 'Alkohol murni dalam minuman umum', 'Bir 5% 500 ml', 'Kaleng chuhai 7% 350 ml', 'Kaleng chuhai 7% 500 ml', 'Sake 15% 1 go (180 ml)'],
  },
  extra: {
    'keisha-warikan#1': ['Empat langkah patungan bertingkat.', 'Langkahnya selalu sama. Jika jumlah orang berubah, ulangi saja berurutan.', 'Cara menghitung', 'Tentukan total biaya', 'Tentukan diskon penyelenggara', 'Bagi kekurangannya ke yang lain', 'Bulatkan ke atas ke ¥100 agar tidak perlu kembalian'],
    'keisha-warikan#2': ['Contoh hitungan: ¥30.000, 10 orang, 2 penyelenggara setengah harga.', '8 orang lainnya membayar ¥3.400 dan penyelenggara ¥1.700. Terkumpul ¥600 lebih.', 'Contoh hitungan (¥30.000, 10 orang)', 'Dasar: ¥30.000 ÷ 10 = ¥3.000', 'Penyelenggara setengah: ¥1.500 × 2 = ¥3.000', 'Sisa: ¥30.000 − ¥3.000 = ¥27.000', '¥27.000 ÷ 8 = ¥3.375 → ¥3.400', 'Total: 3.400×8 + 1.700×2 = ¥30.600'],
    'kanji-shukin-tips#1': ['Perbandingan cara menangani sisa saat ¥10.000 dibagi tiga.', '¥10.000 yang sama meninggalkan kekurangan atau kelebihan yang berbeda menurut aturannya.', 'Membagi ¥10.000 untuk tiga orang', '¥10.000 ÷ 3 = ¥3.333,33…', 'Ke bawah: ¥3.333 × 3 = ¥9.999 (kurang ¥1)', 'Ke atas: ¥3.334 × 3 = ¥10.002 (lebih ¥2)', 'Ke ¥100: ¥3.400 × 3 = ¥10.200 (lebih ¥200)'],
    'kanji-shukin-tips#2': ['Alur menagih yang tidak membuat Anda menalangi semua orang.', 'Umumkan jumlahnya lebih dulu dan catat agar tidak ada masalah nanti.', 'Alur yang tidak membuat Anda menalangi semua', 'Saat memesan, tanya apakah tagihan bisa dipisah', 'Umumkan jumlah dan cara bayar lebih dulu', 'Tagih pada hari-H atau sebelumnya', 'Catat siapa membayar berapa'],
    'joshi-futan#1': ['Survei cara membayar acara kantor: dibagi rata 37%, ditanggung perusahaan 27%, yang lebih tua membayar 21%.', 'Survei Basement Ups (menurut artikel yang dikutip).', 'Siapa yang membayar acara kantor?', 'Tagihan dibagi', 'Ditanggung perusahaan', 'Yang lebih tua membayar'],
    'joshi-futan#2': ['Contoh dengan pengali: manajer ×1,5, staf junior ×0,8, penyelenggara ×0,5.', 'Karena dibagi dengan jumlah pengali, langkah yang sama berlaku untuk jumlah orang berapa pun.', 'Contoh hitungan (¥30.000, 10 orang)', 'Jumlah: 2×1,5 + 6×0,8 + 2×0,5 = 8,8', 'Dasar: ¥30.000 ÷ 8,8 ≈ ¥3.409', 'Manajer (×1,5) ≈ ¥5.114 → ¥5.200', 'Junior (×0,8) ≈ ¥2.727 → ¥2.800', 'Penyelenggara (×0,5) ≈ ¥1.705 → ¥1.800', 'Total: 10.400 + 16.800 + 3.600 = ¥30.800'],
    'sekai-warikan#1': ['Gambaran cara membayar di berbagai negara.', 'Hanya kecenderungan umum. Bahkan dalam satu negara, berbeda menurut generasi dan situasi.', 'Kecenderungan cara membayar', 'Korea: yang senior atau tuan rumah membayar (anak muda juga patungan)', 'Tiongkok: yang mengundang (tuan rumah) membayar', 'Jerman: tip sukarela; tagihan dibulatkan ke atas', 'AS: tip ditambahkan ke harga makanan'],
    'sekai-warikan#2': ['Contoh hitungan: membagi tagihan AS beserta tip untuk empat orang.', 'Tip 18% hanyalah contoh; besarnya berbeda menurut tempat.', 'Patungan dengan tip (4 orang, $100)', 'Makanan: $100', 'Tip (mis. 18%): $100 × 0,18 = $18', 'Total: $100 + $18 = $118', 'Per orang: $118 ÷ 4 = $29,50'],
    'going-dutch#1': ['Lini masa ungkapan «Dutch».', 'Teori perang abad ke-17 adalah cerita populer tanpa bukti.', 'Lini masa «Dutch»', 'Abad ke-17: dari perang Inggris–Belanda? (tanpa bukti)', '1873: «Dutch treat» pertama (koran AS)', '1914: «go Dutch» tercatat', 'Kini: «split the bill» juga lazim'],
    'warikan-rekishi#1': ['Tahun sejak catatan pertama tiap kata sampai 2026.', 'Dihitung dari tahun pemakaian pertama menurut kamus; kata-kata itu mungkin lebih tua.', 'Seberapa «tua» kata-katanya (sampai 2026)', 'Warimae: 2026 − 1737 = 289 tahun', 'Warimae-kanjō: 2026 − 1867 = 159 tahun', 'Warikan: 2026 − 1925 = 101 tahun'],
    'nomanai-hito#1': ['Contoh hitungan: potongan ¥1.000 bagi yang tidak minum.', 'Potongannya dibagi ke yang minum.', 'Contoh hitungan (paket ¥5.000, 12 orang)', 'Potongan: ¥1.000 × 3 = ¥3.000', 'Tambahan per peminum: ¥3.000 ÷ 9 ≈ ¥333', 'Peminum: 5.000 + 333 = ¥5.333 → ¥5.400', 'Bukan peminum: 5.000 − 1.000 = ¥4.000', 'Total: 5.400×9 + 4.000×3 = ¥60.600'],
    'jun-arukoru#1': ['Alkohol murni dihitung dengan rumus.', 'Rumus: ml × kadar (%) ÷ 100 × 0,8. Periksa kadar di label.', 'Memakai rumus', 'Bir 5% 500 ml: 500×5÷100×0,8 = 20 g', 'Chuhai 7% 350 ml: 350×7÷100×0,8 = 19,6 g', 'Chuhai 7% 500 ml: 500×7÷100×0,8 = 28 g', 'Sake 15% 180 ml: 180×15÷100×0,8 = 21,6 g'],
    'jun-arukoru#2': ['Persiapan agar yang tidak minum bisa ikut dengan tenang.', 'Yang terpenting adalah tidak memaksa siapa pun minum.', 'Membuat yang tidak minum nyaman', 'Tulis «tersedia minuman tanpa alkohol» di undangan', 'Saat duduk, tanyakan dulu minuman pilihan masing-masing', 'Jangan memaksa atau menuangkan minuman untuk orang lain', 'Tentukan lebih dulu potongan bagi yang tidak minum'],
    'kousei-haibun#0': ['Contoh D’Hondt: 6 kursi untuk 4 partai.', 'Bagi suara dengan 1, 2, 3… lalu ambil 6 hasil terbesar.', 'Contoh D’Hondt (6 kursi)', 'A 10.000: 10.000 / 5.000 / 3.333 / 2.500 → 4 kursi', 'B 4.500: 4.500 / (2.250) → 1 kursi', 'C 3.000: 3.000 / (1.500) → 1 kursi', 'D 1.000: (1.000) → 0 kursi', 'Enam terbesar: 10.000, 5.000, 4.500, 3.333, 3.000, 2.500'],
    'kousei-haibun#1': ['Langkah metode D’Hondt.', 'Jika mengikuti langkahnya, siapa pun mendapat hasil yang sama.', 'D’Hondt dalam empat langkah', 'Bagi jumlah tiap kelompok dengan 1, 2, 3…', 'Urutkan semua hasil dari yang terbesar', 'Ambil dari atas sebanyak yang akan dibagikan', 'Jumlah yang diperoleh tiap kelompok adalah bagiannya'],
    'kousei-haibun#2': ['Contoh hitungan: 10 hadiah untuk 3 departemen (12, 7, dan 3 orang).', 'Di sini D’Hondt maupun sisa terbesar sama-sama menghasilkan 6, 3, dan 1.', '10 hadiah (A 12, B 7, C 3 orang)', 'D’Hondt A: 12, 6, 4, 3, 2,4, 2 → 6', 'D’Hondt B: 7, 3,5, 2,33 → 3 / C: 3 → 1', 'Sisa terbesar: 22 ÷ 10 = 2,2 orang per hadiah', 'A 5,45 / B 3,18 / C 1,36 → 5, 3, 1', 'Hadiah terakhir untuk A (pecahan terbesar ,45) → 6, 3, 1'],
    'kaihi-takasugi#0': ['Perbandingan berapa kali harga dasar yang dibayar tiap tamu saat kelebihan berubah.', 'Contoh: ¥30.000, 10 orang (1 penyelenggara). Peringatan muncul mulai 1,2.', 'Berapa kali harga dasar?', 'Semua sama', 'Pny. gratis, kelebihan ¥0', 'Pny. gratis, kelebihan ¥3.000', 'Pny. gratis, kelebihan ¥6.000'],
    'kaihi-takasugi#1': ['Contoh harga dasar dan kelipatannya.', 'Dengan kelebihan ¥3.000, tamu membayar sekitar 1,23 kali harga dasar.', 'Contoh hitungan (¥30.000, 10 orang, penyelenggara gratis)', 'Harga dasar: 30.000 ÷ 10 = ¥3.000', 'Kelebihan ¥3.000: bagi ¥33.000 untuk 9 orang', '33.000 ÷ 9 = ¥3.667 → ¥3.700', 'Kelipatan: 3.700 ÷ 3.000 ≈ 1,23', 'Di atas 1,2, jadi muncul peringatan'],
    'kaihi-takasugi#2': ['Apa yang perlu ditulis di undangan.', 'Orang lebih mudah menerima jumlahnya jika tahu alasannya.', 'Yang perlu ditulis di undangan', 'Tulis total biaya dan jumlah orang', 'Sebutkan diskon penyelenggara, jika ada', 'Sebutkan satuan pembulatan (mis. ¥100)', 'Jika ada kelebihan, sebutkan untuk apa'],
  },
  articles: [
    {
      slug: 'keisha-warikan',
      title: 'Cara patungan bertingkat: diskon penyelenggara dan pembulatan, dengan contoh',
      description: 'Apa itu patungan bertingkat («keisha warikan»), cara menghitungnya langkah demi langkah dengan angka nyata, apa yang dilakukan dengan sisa pembulatan, dan seberapa tua kata «warikan».',
      lead: 'Dalam patungan bertingkat, setiap orang membayar jumlah yang berbeda. Bentuk yang paling umum adalah memberi diskon kepada penyelenggara (si «kanji»).',
      sections: [
        { h: 'Apa itu patungan bertingkat?', p: [
          'Dalam patungan biasa, semua orang membayar sama. Dalam patungan bertingkat, jumlahnya bergantung pada peran atau posisi. Misalnya, penyelenggara yang memesan tempat dan mengumpulkan uang membayar lebih sedikit.',
          'Tidak ada aturan baku. «Penyelenggara bayar setengah» atau «atasan bayar 1,5 kali» adalah contoh yang umum, tetapi sepakati sesuatu yang nyaman bagi semua orang.',
        ] },
        { h: 'Langkah-langkahnya', p: [
          '(1) Tentukan total biaya. (2) Tentukan diskon penyelenggara. (3) Bagi kekurangan akibat diskon itu ke peserta lain. (4) Bulatkan ke atas ke ¥100 atau satuan serupa agar tidak banyak kembalian.',
          'Langkah (3) adalah bagian yang sering salah jika dihitung manual, karena hasilnya jarang habis dibagi. Kalkulator menghindarkan hal itu.',
        ] },
        { h: 'Contoh: ¥30.000, 10 orang, 2 penyelenggara setengah harga', p: [
          'Jumlah dasarnya ¥30.000 ÷ 10 = ¥3.000. Jika 2 penyelenggara membayar setengah (¥1.500), keduanya hanya menyumbang ¥3.000. Sisa ¥27.000 harus dibayar 8 orang lainnya: ¥3.375 per orang.',
          'Dibulatkan ke atas ke ¥100, 8 orang lainnya membayar ¥3.400 per orang dan penyelenggara ¥1.700 per orang (setengahnya, dibulatkan dengan cara yang sama). Totalnya ¥3.400 × 8 + ¥1.700 × 2 = ¥30.600, yaitu ¥600 lebih banyak dari biaya.',
          'Putuskan dulu apa yang dilakukan dengan ¥600 itu sebelum menagih: dibawa ke acara berikutnya atau dibiarkan untuk penyelenggara.',
        ] },
        { h: 'Hal yang perlu diperhatikan', p: [
          'Beri tahu semua orang soal diskon sebelum menagih, dengan alasan singkat, maka akan lebih mudah diterima.',
          'Jika selisihnya besar, sebagian orang akan merasa tidak adil. Setelah diskon, periksa berapa kali jumlah dasar yang dibayar orang lain. Kanji Warikan menampilkan perbandingan ini pada hasilnya.',
        ] },
        { h: 'Hitungan kami: berapa lebih banyak yang dibayar yang lain jika penyelenggara bayar setengah atau gratis?', p: [
          'Kami menghitung dengan kalkulator situs ini sebuah acara ¥4.000 per orang (total = ¥4.000 × jumlah orang) dengan 1 penyelenggara, dibulatkan ke atas ke ¥100.',
          'Saat penyelenggara bayar setengah, yang lain membayar ¥4.600 untuk 4 orang (1,15×), ¥4.400 untuk 6 (1,10×), ¥4.300 untuk 10 (1,07×), dan ¥4.200 untuk 20 (1,05×). Saat penyelenggara gratis: ¥5.400 untuk 4 (1,35×), ¥4.800 untuk 6 (1,20×), ¥4.500 untuk 10 (1,13×), dan ¥4.300 untuk 20 (1,07×).',
          'Bedanya benar-benar terasa di kelompok kecil. Di atas 10 orang, bahkan penyelenggara gratis hanya menambah sekitar ¥500 per orang.'
        ] },
        { h: 'Patokan kami: lewat 1,2×, ganti cara diskonnya', p: [
          'Dari angka di atas, penyelenggara gratis membuat yang lain mencapai 1,2 kali jumlah dasar bila kelompoknya 6 orang atau kurang. Di titik itu wajar kalau ada yang merasa agak mahal.',
          'Ganti gratis menjadi setengah harga, atau bagi peran penyelenggara ke 2 orang. Memutuskan sambil melihat angka "berapa kali jumlah dasar" di hasil membuat pembicaraan jauh lebih mudah.'
        ] },
      ],
      tips: [
        { h: '«Warikan» adalah singkatan dari «warimae kanjo»', p: 'Kamus menyebut «warikan» sebagai singkatan dari «warimae kanjo». Contoh pertama yang dikonfirmasi dalam Nihon Kokugo Daijiten konon tahun 1737 untuk «warimae», 1867 untuk «warimae kanjo», dan 1925 untuk «warikan». Jadi kata ini lebih tua daripada era Showa.' },
        { h: 'Putuskan siapa yang menerima kelebihan sebelum kelebihan itu muncul', p: 'Ketika pembulatan ke atas menyisakan beberapa ratus yen, orang mulai bertanya «ini punya siapa?». Satu baris di pemberitahuan penagihan — «kelebihan untuk penyelenggara» atau «dibawa ke lain kali» — mencegah pertengkaran.' },
      ],
      faq: [
        { q: 'Mulai dari berapa orang patungan bertingkat bisa dipakai?', a: 'Mulai dari 2 orang. Semakin banyak orang, semakin kecil bagian diskon yang ditanggung tiap orang.' },
        { q: 'Seberapa besar diskon untuk penyelenggara?', a: 'Tidak ada aturan. Setengah atau gratis adalah contoh yang umum, tetapi putuskan bersama peserta.' },
        { q: 'Apa yang dilakukan dengan uang sisa pembulatan ke atas?', a: 'Putuskan sebelum menagih. Bisa dibawa ke acara berikutnya atau dibiarkan untuk penyelenggara.' },
        { q: 'Bisakah patungan bertingkat dihitung dengan aplikasi atau alat online?', a: 'Bisa. Di Kanji Warikan Anda memasukkan biaya, jumlah orang, dan diskon penyelenggara, lalu alat ini menghitung bagian tamu dan penyelenggara, dibulatkan ke ¥100 atau sejenisnya. Tanpa daftar.' },
      ],
      sources: ['MoneyForward: asal kata «warikan» (memuat tahun kemunculan pertama dari Nihon Kokugo Daijiten; berbahasa Jepang)'],
    },
    {
      slug: 'kanji-shukin-tips',
      title: 'Lima tips agar penyelenggara lebih mudah menagih: pembulatan dan patungan nontunai',
      description: 'Lima tips untuk mengurangi pecahan, uang kembalian, dan talangan dari kantong sendiri. Termasuk empat cara menangani pecahan dan hasil survei tentang patungan nontunai.',
      lead: 'Menagih uang adalah hal yang paling dikhawatirkan penyelenggara. Beberapa kebiasaan kecil dapat meringankan bebannya.',
      sections: [
        { h: '1. Tentukan aturan pembulatan lebih dulu', p: [
          'Pecahan dapat ditangani dengan empat cara: dibulatkan ke bawah, ke atas, disesuaikan oleh penyelenggara, atau patungan bertingkat. Membagi ¥10.000 untuk 3 orang menghasilkan ¥3.333,33…: dibulatkan ke bawah (¥3.333) kurang ¥1, dibulatkan ke atas (¥3.334) lebih ¥2.',
          'Selisihnya hanya beberapa yen hingga beberapa ratus yen, tetapi memutuskan lebih dulu siapa yang menanggung dan apa yang dilakukan dengan kelebihannya membuat penagihan jauh lebih lancar.',
        ] },
        { h: '2. Bulatkan ke ¥100', p: [
          'Pembulatan ke atas ke ¥100 hampir menghilangkan uang kembalian, tetapi menyisakan beberapa ratus yen. Tulis di pemberitahuan apakah kelebihan itu dibawa ke acara berikutnya atau menjadi milik penyelenggara.',
        ] },
        { h: '3. Umumkan jumlahnya sebelumnya', p: [
          'Dengan memberi tahu jumlah sebelum hari-H, orang bisa menyiapkan dompet. Jika menagih secara nontunai, kirim nomor rekening atau ID pembayaran bersamaan dengan pemberitahuan.',
        ] },
        { h: '4. Kurangi talangan', p: [
          'Jika penyelenggara membayar semuanya di muka, bebannya besar dan ia juga menanggung risiko jika uang tidak masuk. Untuk kelompok besar, tanyakan kepada restoran saat memesan apakah tagihan bisa dipisah.',
        ] },
        { h: '5. Serahkan hitungan dan pencatatan kepada alat', p: [
          'Patungan bertingkat dan diskon mudah salah jika dihitung manual. Kalkulator memberi jawaban dengan cepat dan benar. Jika Anda menyimpan siapa membayar berapa di Halaman Saya, Anda bisa melihatnya lagi lain kali.',
        ] },
        { h: 'Hitungan kami: seberapa besar sisa uang bertambah jika pembulatannya lebih kasar?', p: [
          'Untuk kelompok 10 orang, kami menghitung semua biaya dari ¥20.000 sampai ¥60.000 dengan langkah ¥10 (tanpa diskon, dibulatkan ke atas). Rata-rata sisanya ¥45 dengan satuan ¥10, ¥495 dengan ¥100, ¥2.494 dengan ¥500, dan ¥4.994 dengan ¥1.000.',
          'Untuk 20 orang, rata-rata ¥995 dengan ¥100 dan ¥9.994 dengan ¥1.000. Kira-kira, rata-rata sisa adalah "jumlah orang × satuan ÷ 2". Satuan ¥1.000 memudahkan kembalian, tetapi sisanya bisa mendekati ¥10.000, jadi tentukan dulu untuk apa.'
        ] },
        { h: 'Trik kecil: tarif berakhiran 500 cukup satu koin kembalian', p: [
          'Jika semua membayar dengan uang kertas ¥1.000, ¥3.300 atau ¥4.300 perlu kembalian ¥700: 3 koin (satu ¥500 dan dua ¥100). ¥3.400 perlu 2. ¥3.500 atau ¥4.500 cukup satu koin ¥500.',
          'Untuk 10 orang, cukup siapkan 10 koin ¥500. Jika anggaran agak longgar, membulatkan ke ¥500 layak dipertimbangkan.'
        ] },
      ],
      tips: [
        { h: 'Menagih nontunai masih kebiasaan minoritas', p: 'Dalam survei Ateam tahun 2022 (orang berusia 15 tahun ke atas, 645 responden), 25,4% pernah memakai pembayaran nontunai saat menyerahkan uang kepada penagih — sekitar 1 dari 4 orang. Cara yang paling umum adalah transfer perorangan lewat PayPay.' },
        { h: 'Hasilnya sangat berbeda menurut siapa yang ditanya', p: 'Dalam survei tahun 2024 terhadap karyawan SoftBank, hampir 70% membagi tagihan dengan transfer PayPay. Sebaliknya, Forbes JAPAN melaporkan bahwa «lebih dari 80% masih membayar tunai». Kelompok yang berbeda memberi hasil berbeda, jadi Anda tidak bisa mengira kelompok Anda nontunai. Sediakan tunai sebagai pilihan saat menagih.' },
      ],
      faq: [
        { q: 'Lebih baik menagih sebelumnya atau pada hari-H?', a: 'Untuk kelompok besar, menagih lebih dulu lewat transfer bisa lebih mudah. Untuk kelompok kecil, pada hari-H pun tidak masalah. Pilih sesuai suasana acara.' },
        { q: 'Bagaimana jika ada yang tidak membayar?', a: 'Tetap tenang dan hubungi orangnya secara pribadi. Menunjukkan rincian jumlahnya membantu.' },
        { q: 'Cara paling mudah mengumpulkan iuran?', a: 'Umumkan jumlahnya lebih dulu lalu tagih di meja masuk, atau minta dikirim lebih dulu lewat aplikasi pembayaran. Keduanya, dengan pembulatan ke ¥100 atau sejenisnya, mengurangi kembalian.' },
      ],
      sources: ['Ateam: survei patungan nontunai (Juni 2022; berbahasa Jepang)', 'SoftBank News (29 Januari 2024; berbahasa Jepang)', 'Forbes JAPAN: «Lebih dari 80% patungan masih tunai» (berbahasa Jepang)', 'Curythm: cara menangani pecahan, perbandingan 4 metode (berbahasa Jepang)'],
    },
    {
      slug: 'joshi-futan',
      title: 'Membuat atasan membayar lebih di acara kantor: menentukan perbandingan dengan pengali',
      description: 'Cara menentukan berapa lebih banyak yang dibayar atasan atau senior di acara kantor memakai pengali, dengan contoh hitungan dan hasil survei tentang cara acara kantor dibayar.',
      lead: 'Di acara kantor, atasan dan senior sering membayar lebih. Tidak ada perbandingan yang baku, jadi berikut beberapa cara memikirkannya.',
      sections: [
        { h: 'Tidak ada aturan baku', p: [
          'Tidak ada hukum atau aturan yang menetapkan seberapa lebih banyak atasan harus membayar. Putuskan sesuai kebiasaan perusahaan dan departemen, jumlahnya, dan perasaan para peserta.',
        ] },
        { h: 'Pengali menjaga hitungan tetap sederhana saat jumlah orang berubah', p: [
          '(1) Tentukan jumlah dasar. (2) Tentukan, untuk tiap posisi, berapa kali jumlah dasar yang dibayarnya. (3) Bagi biaya dengan jumlah semua pengali. Jika jumlah orang berubah, ulangi saja ketiga langkah ini.',
          'Contoh: ¥30.000, 10 orang. 2 atasan ×1,5, 6 staf junior ×0,8, 2 penyelenggara ×0,5. Jumlah pengalinya 2×1,5 + 6×0,8 + 2×0,5 = 8,8. Jumlah dasarnya ¥30.000 ÷ 8,8 ≈ ¥3.409.',
          'Atasan membayar sekitar ¥5.114, junior sekitar ¥2.727, dan penyelenggara sekitar ¥1.705. Dibulatkan ke atas ke ¥100: atasan ¥5.200, junior ¥2.800, penyelenggara ¥1.800. Totalnya ¥10.400 + ¥16.800 + ¥3.600 = ¥30.800, yaitu ¥800 lebih banyak.',
        ] },
        { h: 'Jangan berlebihan dengan pengali', p: [
          'Jika selisihnya besar, acara itu menjadi acara yang hanya bisa dihadiri yang mampu. Memulai dari sekitar ×1,2–1,5 untuk atasan memudahkan penyesuaian. Ini perkiraan kasar, bukan aturan.',
        ] },
        { h: 'Beri tahu sebelumnya', p: [
          'Jelaskan alasan jumlahnya kepada atasan maupun junior sebelumnya. Baru tahu saat tagihan datang membuat orang sulit membayar dengan senang hati.',
        ] },
        { h: 'Hitungan kami: atasan bayar 1,5×, yang lain hanya hemat ¥200', p: [
          'Untuk makan malam ¥40.000 bersama 10 orang dengan 1 atasan, dasarnya ¥4.000 per orang. Pada 1,5× atasan membayar ¥5.800 dan yang lain ¥3.800; pada 2× ¥7.300 dan ¥3.700; pada 3× ¥10.000 dan ¥3.400.',
          'Atasan membayar ¥1.800 lebih, tetapi tiap orang lain hanya hemat ¥200. Dengan 5 orang hematnya ¥300, dengan 20 orang ¥100. Di kelompok besar, tambahan dari atasan lebih merupakan bentuk perhatian daripada potongan harga, dan itu mengubah cara memintanya.'
        ] },
        { h: 'Ucapkan terima kasih atas hasilnya, bukan jumlahnya', p: [
          'Hanya "terima kasih sudah bayar lebih" terdengar agak formal. Kalimat seperti "berkat Bapak/Ibu, anggota baru hanya bayar ¥3.800 dan yang tahun kedua bisa ikut dengan santai" jauh lebih mengena.',
          'Melakukannya dalam 2 kesempatan juga bagus: beberapa kata dari penyelenggara di akhir acara, lalu pesan keesokan harinya.'
        ] },
      ],
      tips: [
        { h: 'Cara yang paling umum membayar acara kantor adalah dibagi rata', p: 'Dalam survei Basement Ups, cara membayar acara kantor adalah: dibagi rata 37%, ditanggung perusahaan 27%, yang lebih tua membayar 21% (artikel yang memuatnya tidak mencantumkan tanggal). «Atasan membayar semuanya» bukan pola utama.' },
        { h: 'Sedikit lebih dari separuh ingin ditraktir atasan', p: 'Dalam survei Mynavi News tahun 2017 (303 orang), 57,8% menjawab ingin ditraktir atasan dan 42,2% menjawab tidak. Lebih dari 4 dari 10 orang tidak mengharapkannya. Meskipun atasan membayar lebih, menjaga jumlahnya pada tingkat yang mudah diberi ucapan «terima kasih» membuat orang kurang canggung.' },
      ],
      faq: [
        { q: 'Biasanya atasan membayar berapa kali lebih banyak?', a: 'Tidak ada angka baku. Ada contoh seperti ×1,2–1,5, tetapi ikuti kebiasaan perusahaan Anda.' },
        { q: 'Apakah Kanji Warikan mendukung pengali?', a: 'Kanji Warikan memungkinkan Anda mengatur diskon penyelenggara dan kelebihan. Alat ini juga menampilkan berapa kali jumlah dasar yang dibayar orang lain.' },
        { q: 'Bagaimana meminta atasan membayar lebih?', a: 'Biasanya penyelenggara bertanya lebih dulu: "Apakah kali ini Bapak/Ibu bersedia menambah sedikit?" Mengusulkan rasio atau jumlah memudahkan keputusan.' },
      ],
      sources: ['Financial Field: «Bawahan saya menjadi atasan saya…» (survei Basement Ups; berbahasa Jepang)', 'Mynavi News: «Apakah Anda ingin ditraktir atasan?» (2017; berbahasa Jepang)'],
    },
    {
      slug: 'sekai-warikan',
      title: 'Cara membagi tagihan di dunia: Korea, Tiongkok, Jerman, dan AS',
      description: 'Di Korea yang lebih senior membayar, di Tiongkok tuan rumah, di Jerman tip bersifat sukarela dan pembulatan ke atas lazim, di AS tip ditambahkan. Perbedaan budaya saat membayar, dengan sumber.',
      lead: 'Meskipun patungan itu hal biasa di Jepang, gagasan tentang «siapa yang membayar» sangat beragam di dunia. Berguna sebelum perjalanan dinas, belajar di luar negeri, atau makan bersama teman asing.',
      sections: [
        { h: 'Korea: biasanya yang senior dan tuan rumah membayar, tetapi mulai berubah', p: [
          'Acara makan malam kantor di Korea disebut «hoesik». Menurut Korea JoongAng Daily, masih lazim orang yang lebih senior atau tuan rumah pertemuan (terutama dalam bisnis) membayar untuk semua orang.',
          'Sementara itu, anak muda makin sering patungan. Korea Times melaporkan bahwa Gen Z cenderung membayar hanya apa yang dipesan masing-masing, yang bisa terasa dingin bagi generasi lebih tua yang terbiasa bergiliran membayar.',
        ] },
        { h: 'Tiongkok: tuan rumah membayar; patungan untuk hubungan yang dekat', p: [
          'Di Tiongkok, orang yang mengundang (tuan rumah) langsung membayar tanpa memikirkan jumlahnya, yang menunjukkan ketulusan. Beberapa penjelasan menyebut patungan (AA) bisa dianggap perhitungan, kecuali antarteman yang benar-benar dekat.',
          'Di antara teman, bergiliran mentraktir juga lazim. Di kota seperti Beijing dan Shanghai, anak muda memang patungan, dibantu fitur bagi tagihan di aplikasi pembayaran. Namun perbedaan menurut kota dan generasi besar, jadi lebih aman tidak menggeneralisasi.',
        ] },
        { h: 'Jerman: tip bersifat sukarela; pembulatan ke atas lazim', p: [
          'Informasi wisata resmi Berlin menyebut tip bersifat sukarela — kebiasaan, bukan kewajiban. Restoran biasanya tidak menambahkan biaya layanan pada tagihan, jadi di restoran dan kafe santai kebiasaan setempat adalah membulatkan ke atas ke jumlah berikutnya.',
        ] },
        { h: 'AS: tip ditambahkan di atas harga makanan', p: [
          'Di restoran Amerika, tip ditambahkan pada harga makanan. Banyak tempat memungkinkan Anda memilih persentase tip di layar pembayaran. «Gratuity» atau «service charge» mungkin sudah termasuk dalam tagihan, jadi periksalah.',
          'Saat patungan, putuskan lebih dulu apakah tip dibagi rata atau sesuai apa yang dimakan masing-masing.',
        ] },
        { h: 'Hitungan kami: makan malam ¥48.000 untuk 8 orang, dibayar ala 4 negara', p: [
          'Dibagi rata ala Jepang, ¥6.000 per orang. Ditambah tip 18% seperti di restoran Amerika, totalnya ¥56.640 atau ¥7.080 per orang; dengan 20%, ¥7.200 per orang.',
          'Jika 2 orang senior membayar 1,5 bagian seperti yang sering terjadi di Korea, mereka membayar ¥8.000 dan 6 lainnya ¥5.400. Jika masing-masing membayar pesanannya seperti di Jerman, tergantung pesanan. Makanan yang sama bisa berbeda lebih dari ¥1.000 per orang tergantung cara membayar.'
        ] },
        { h: 'Dengan teman dari luar negeri, sepakati di kalimat pertama', p: [
          'Dengan orang dari budaya pembayaran berbeda, bersepakat saat duduk membuat semuanya sederhana. "Shall we split it evenly?" atau "Separate checks?" adalah cara mudah bertanya.',
          'Di negara yang memakai tip, bilang di awal "kita bagi termasuk tip" agar tidak perlu menghitung ulang di akhir.'
        ] },
      ],
      tips: [
        { h: 'Di Tiongkok, aplikasi membantu membagi tagihan', p: 'Aplikasi pembayaran Tiongkok punya fitur bagi tagihan. Menurut penjelasan, Alipay punya fitur «AA» dan WeChat punya fitur bagi tagihan di dalam obrolan grup. Aplikasi menurunkan hambatan psikologis untuk patungan.' },
        { h: 'Bahkan dalam satu negara, generasinya berbeda', p: 'Di Korea anak muda lebih sering patungan, begitu pula di kota-kota Tiongkok. Jangan berasumsi «di negara ini begitu»; bertanya «bayar terpisah atau bersama?» adalah yang paling aman.' },
      ],
      faq: [
        { q: 'Apakah patungan itu tidak sopan di luar negeri?', a: 'Tergantung negara dan situasinya. Di Tiongkok, patungan dengan orang yang tidak akrab bisa dihindari. Jika ragu, tanyakan dulu kebiasaan mereka.' },
        { q: 'Bagaimana menangani tip saat patungan?', a: 'Anda bisa membaginya rata atau menurut apa yang dimakan masing-masing. Memutuskannya lebih dulu membuat pembayaran lebih lancar.' },
        { q: 'Bagaimana orang Korea membagi tagihan?', a: 'Kebiasaan bahwa yang lebih tua atau yang mengundang membayar masih kuat, tetapi patungan disebut makin umum di kalangan muda. Tergantung hubungan, jadi bertanya adalah pilihan paling aman.' },
      ],
      sources: ['Korea JoongAng Daily: «I’ll get it. My treat!»', 'Korea Times: Gen Z membagi biaya persis', 'eChineseLearning: kapan patungan (AA)', 'Berlin.de: tip', 'JAL Card: tip di AS (berbahasa Jepang)'],
    },
    {
      slug: 'going-dutch',
      title: 'Mengapa patungan disebut «going Dutch»? Mitos dan apa yang diketahui',
      description: 'Asal-usul «going Dutch». Adakah bukti cerita populer tentang hinaan dalam perang Inggris–Belanda? Apa kata kamus dan sumber etimologi, dengan bahasa sederhana.',
      lead: 'Ungkapan bahasa Inggris untuk patungan adalah «going Dutch». Mengapa orang Belanda?',
      sections: [
        { h: 'Arti: setiap orang membayar bagiannya', p: [
          '«Dutch treat» dan «going Dutch» berarti setiap orang membayar bagiannya sendiri, bukan satu orang membayar untuk semua. Padanannya dalam bahasa Jepang adalah «warikan».',
        ] },
        { h: 'Cerita populer: perang Inggris–Belanda', p: [
          'Sebuah cerita yang luas beredar mengatakan bahwa pada perang abad ke-17 antara Inggris dan Belanda, orang Inggris mengejek orang Belanda sebagai pelit, dan dari situlah ungkapan itu lahir. Atlas Obscura, sebuah majalah web, juga memperkenalkan kemungkinan bahwa persaingan itu menjadi asalnya.',
        ] },
        { h: 'Pandangan kamus: tidak ditemukan bukti', p: [
          'Dictionary.com menyatakan tidak menemukan bukti yang mendukung cerita itu. «Dutch treat» pertama tercatat di koran Missouri tahun 1873, dan pandangan yang paling kuat adalah bahwa ini ungkapan Amerika abad ke-19. Bentuk kata kerja «go Dutch» tercatat tahun 1914.',
          'Dictionary.com menjelaskan bahwa «Dutch» di sini mungkin bukan merujuk pada orang Belanda, melainkan «Pennsylvania Dutch» (imigran keturunan Jerman dan Swiss). Sumber lain menjelaskan bahwa «Dutch» pernah dipakai dengan arti Jerman. Jadi bahkan pendapat tentang apa yang dirujuk «Dutch» pun berbeda-beda.',
        ] },
        { h: 'Catatan tentang pemakaian', p: [
          'Saat berbicara dengan orang asing, mengatakan «Let’s split the bill.» membuat Anda tidak perlu memikirkan asal-usul ungkapan itu.',
        ] },
        { h: 'Contoh pesan menagih dalam bahasa Inggris', p: [
          '"It comes to 3,800 yen each. Please pay me by Friday. Cash or PayPay is fine." (Sekian per orang; bayar ke saya sebelum Jumat, tunai atau PayPay.)',
          'Jika penyelenggara mendapat diskon, tambahkan alasannya agar tidak salah paham: "The organizers pay a little less, so it is 4,300 yen for everyone else."'
        ] },
        { h: 'Apa bahasa Inggrisnya patungan bertingkat?', p: [
          'Tidak ada satu kata untuk pembagian yang jumlahnya berbeda tiap orang. "Split it unevenly" atau "split it by ratio" sudah menyampaikan maksudnya.',
          'Menyebut berapa bagian yang dibayar seseorang, seperti "The boss pays 1.5 shares.", konkret dan mudah dipahami.'
        ] },
      ],
      tips: [
        { h: 'Ada ungkapan bahasa Inggris lain untuk hal yang sama', p: '«Split the bill» dan «Let’s split it» hanya berarti membagi tagihan dan dipahami siapa pun. Ungkapan itu tidak memakai «Dutch», jadi Anda tidak perlu khawatir soal etimologinya.' },
        { h: 'Berhati-hatilah dengan etimologi yang menarik', p: 'Cerita asal kata yang menarik mudah menyebar dan sering menjadi keyakinan umum tanpa bukti. Seperti di sini, penyusun kamus kadang menulis «tidak ada bukti». Lebih tepat mengatakan «konon ada teori bahwa…».' },
      ],
      faq: [
        { q: 'Apakah «Going Dutch» sebuah hinaan?', a: 'Salah satu teori asalnya adalah bahwa ungkapan ini mengejek orang Belanda, jadi sebagian orang memperhatikannya. Asal sebenarnya tidak diketahui, jadi «split the bill» adalah alternatif yang aman.' },
        { q: 'Sejak kapan dipakai?', a: 'Contoh tertua «Dutch treat» konon dari koran Amerika tahun 1873, dan «go Dutch» tercatat tahun 1914.' },
        { q: 'Ungkapan bahasa Inggris apa yang paling umum untuk patungan?', a: '"Split the bill" paling banyak dipakai. "Go Dutch" juga dimengerti, tetapi sebagian orang merasa agak kuno.' },
      ],
      sources: ['Dictionary.com: going Dutch', 'Atlas Obscura: The Warlike Origins of «Going Dutch»', 'World Wide Words: Going Dutch'],
    },
    {
      slug: 'warikan-rekishi',
      title: 'Sejarah dan asal-usul «warikan»: dari «kakushutsu» ke «warikan»',
      description: 'Seberapa tua kata «warikan»? Kami menelusurinya lewat tahun kemunculan pertama di kamus: «kakushutsu» pada akhir zaman Muromachi, «warimae» pada zaman Edo, dan «warikan» pada awal era Showa.',
      lead: 'Kata «warikan» yang Anda pakai tanpa berpikir adalah bentuk terbaru dari kata-kata yang berasal dari zaman Muromachi (sebelum 1573).',
      sections: [
        { h: 'Akhir zaman Muromachi: «kakushutsu»', p: [
          'Pada akhir zaman Muromachi (abad ke-16), setiap orang yang menyumbang sedikit uang atau barang disebut «kakushutsu». Artinya bukan membagi sama rata; setiap orang memberi sesuai kemampuannya.',
        ] },
        { h: '1737: «warimae»', p: [
          'Menurut Nihon Kokugo Daijiten, contoh tertua «warimae», yang berarti bagian yang sama, adalah tahun 1737 — pertengahan zaman Edo. «Warimae» adalah bagian yang ditetapkan bagi tiap orang saat uang dikumpulkan atau dibagi.',
        ] },
        { h: '1867: «warimae kanjo»; 1925: «warikan»', p: [
          'Contoh tertua «warimae kanjo» konon tahun 1867 (tahun-tahun terakhir zaman Edo). Bentuk singkat «warikan» konon tahun 1925 (akhir era Taisho). Penulisan «割り勘» konon menyebar pada awal era Showa.',
        ] },
        { h: '«Warikan» yang sekarang berasal dari sekitar 100 tahun lalu', p: [
          'Kata «warikan» dapat ditelusuri ke catatan berusia sekitar 100 tahun. Namun, tahun kemunculan pertama di kamus adalah «contoh tertua yang terkonfirmasi», belum tentu tahun kata itu mulai dipakai. Mungkin sudah dipakai lebih awal.',
        ] },
        { h: 'Menghitung tahun: berapa lama kata ini memendek', p: [
          'Jika contoh paling awal di kamus dijajarkan, dari "warimae" (1737) ke "warimae kanjo" (1867) butuh 130 tahun, lalu 58 tahun hingga "warikan" (1925). Pada 2026, "warikan" berusia 101 tahun dalam catatan.',
          'Terlihat kata yang panjang memendek karena dipakai. Kini juga sering ditulis dengan katakana.'
        ] },
        { h: 'Kata lain untuk warikan dan kapan memakainya', p: [
          'Untuk bagi rata, "kinto-wari" atau "atama-wari"; untuk bayar sesuai yang dimakan, "jippi seisan" atau "kakuji barai"; untuk jumlah berbeda menurut peran, "keisha warikan". Kata yang tepat mencegah salah paham.',
          'Di pesan penagihan, "warikan" saja biasanya dibaca sebagai "rata". Jika jumlahnya berbeda, tulis "patungan bertingkat" sejak awal.'
        ] },
      ],
      tips: [
        { h: 'Teori bahwa asalnya dari «membagi tagihan» tidak dapat dikonfirmasi', p: 'Sering ditemukan penjelasan bahwa «warikan berasal dari “membagi tagihan”», tetapi dalam cakupan yang kami periksa, kami tidak menemukan pernyataan yang mendukungnya secara langsung. Kamus menyebutnya singkatan dari «warimae kanjo».' },
        { h: 'Sejak zaman Edo ada beberapa kata untuk gagasan yang sama', p: 'Makna yang sama diungkapkan dengan «kakushutsu», «warimae», dan «warimae kanjo», dengan sedikit perubahan menurut zaman. Patungan bertingkat masa kini dapat dilihat sebagai bentuk baru yang menambahkan perbedaan posisi pada gagasan membagi sama rata.' },
      ],
      faq: [
        { q: 'Apakah patungan adalah kebiasaan khas Jepang?', a: 'Bukan. Bahasa Inggris punya «going Dutch» dan «split the bill». Namun siapa yang membayar berbeda menurut negara.' },
        { q: 'Apa arti «kan» dalam «warikan»?', a: 'Kamus menyebut ini bentuk singkat «warimae kanjo», dan «kan» dianggap berasal dari «kanjo» (tagihan).' },
        { q: 'Apa kata lain yang berarti warikan?', a: '"Kinto-wari", "atama-wari", "kakuji barai", "jippi seisan", dan "keisha warikan" umum dipakai. Memilih kata sesuai cara pembagian mencegah kebingungan saat menagih.' },
      ],
      sources: ['MoneyForward: asal kata «warikan» (memuat tahun kemunculan pertama dari Nihon Kokugo Daijiten; berbahasa Jepang)'],
    },
    {
      slug: 'nomanai-hito',
      title: 'Bagaimana yang tidak minum sebaiknya membayar: sama, lebih murah, atau tagihan terpisah',
      description: 'Tiga cara bagi yang tidak minum membayar di acara minum-minum, beserta baik-buruknya masing-masing. Dalam survei, lebih dari 30% tidak puas dengan pembayaran di acara kantor.',
      lead: 'Adilkah jika yang minum dan yang tidak minum membayar sama? Ini topik yang sering membuat penyelenggara bingung.',
      sections: [
        { h: 'Tiga cara', p: [
          '(1) Semua membayar sama. Paling sederhana, tetapi yang tidak minum cenderung tidak senang. (2) Yang tidak minum membayar sedikit lebih murah. Potongan ¥500–1.000 lazim dipakai. (3) Minuman ditagih terpisah. Adil karena orang membayar apa yang diminumnya, tetapi lebih repot.',
        ] },
        { h: 'Contoh untuk (2)', p: [
          'Contoh: paket minum sepuasnya seharga ¥5.000 untuk 12 orang (9 minum, 3 tidak). 3 orang yang tidak minum mendapat potongan ¥1.000. Mereka membayar total ¥3.000 lebih sedikit, dan 9 orang yang minum membagi selisih itu. ¥3.000 ÷ 9 ≈ ¥333, sehingga yang minum membayar ¥5.333, dibulatkan ke atas menjadi ¥5.400. Yang tidak minum membayar ¥4.000.',
          'Totalnya ¥5.400 × 9 + ¥4.000 × 3 = ¥60.600, yaitu ¥600 lebih banyak dari biaya ¥60.000.',
        ] },
        { h: 'Putuskan lebih dulu dan tulis di undangan', p: [
          'Jika seseorang berkata setelah acara, «yang minum harusnya bayar lebih», akan timbul pertengkaran. Jika undangan memuat satu baris — «yang tidak minum dapat potongan ¥1.000» — peserta bisa memilih sendiri.',
        ] },
        { h: 'Jangan memaksa minum', p: [
          'Orang tidak minum karena banyak alasan: kondisi tubuh, mengemudi, kesehatan. Tanpa menanyakan alasannya pun, menawarkan pilihan yang «lebih murah» membuat yang tidak minum bisa ikut dengan nyaman.',
        ] },
        { h: 'Hitungan kami: yang tidak minum diberi diskon 30% atau setengah harga', p: [
          'Untuk makan malam ¥50.000 bersama 10 orang, dibulatkan ke ¥100: dengan 1 orang tidak minum diskon 30%, yang minum membayar ¥5.200 dan dia ¥3.600. Dengan 2 orang, ¥5.400 dan ¥3.700; dengan 3, ¥5.600 dan ¥3.900.',
          'Setengah harga dengan 2 orang tidak minum berarti ¥5.600 untuk yang minum dan ¥2.800 untuk mereka; dengan 3, ¥5.900 dan ¥2.900. Jika yang tidak minum 3 orang atau lebih, diskon 30% alih-alih setengah menjaga tambahan bagi yang minum sekitar ¥600 per orang.'
        ] },
        { h: 'Satu baris untuk pesan pemberitahuan', p: [
          '"Yang tidak minum membayar ¥3.600 (bagian minum sepuasnya sudah dikurangi)." Menulis jumlah dan alasannya bersamaan membuat tak seorang pun perlu mengangkat topik itu sendiri.',
          'Setiap orang punya alasan sendiri untuk tidak minum. Cukup tulis "yang tidak minum" agar bisa memilih tanpa menjelaskan.'
        ] },
      ],
      tips: [
        { h: 'Lebih dari 30% tidak puas dengan pembayaran di acara minum-minum', p: 'Dalam survei pring tahun 2018, lebih dari 30% orang tidak puas dengan pembayaran di acara kantor, dan dilaporkan masalah seperti orang pulang tanpa membayar.' },
        { h: 'Ketidakpuasan soal «sama untuk yang tidak minum» masih terdengar', p: 'Artikel Mynavi News tahun 2026 juga memuat ketidakpuasan karena yang tidak minum membayar sama seperti yang minum, serta suara yang tidak bisa menerimanya sebagai «perpanjangan pekerjaan» (persentasenya tidak dapat dipastikan dari artikel). Soal jamuan di Tiongkok pun ditunjukkan bahwa membagi rata tidak adil karena besarnya konsumsi alkohol dan rokok. Ini kekhawatiran yang melintasi batas negara.' },
      ],
      faq: [
        { q: 'Bagaimana memperlakukan yang hanya minum minuman tanpa alkohol?', a: 'Pada paket minum sepuasnya, ada contoh membuat yang hanya minum tanpa alkohol sedikit lebih murah. Penyelenggara menentukan selisihnya dan menulisnya di undangan.' },
        { q: 'Bagaimana jika penyelenggara yang paling banyak minum?', a: 'Pikirkan diskon penyelenggara terpisah dari perbedaan banyaknya minum. Menulis keduanya di undangan membuatnya lebih mudah diterima.' },
        { q: 'Apakah yang tidak minum membayar sama di paket minum sepuasnya?', a: 'Banyak restoran mengenakan paket untuk semua orang, jadi sering sama. Jika terasa kurang pas, yang lain bisa menanggung sedikit-sedikit bagian yang tidak minum.' },
      ],
      sources: ['Mynavi News (7 November 2026; berbahasa Jepang)', 'pring: survei pembayaran di acara minum kantor (2018; berbahasa Jepang)', 'eChineseLearning: kapan patungan (AA)'],
    },
    {
      slug: 'jun-arukoru',
      title: 'Hitung minuman dalam «alkohol murni»: 500 ml bir sekitar 20 g, bagaimana dengan sekaleng chuhai?',
      description: 'Satu gelas tidak selalu sama dengan satu gelas. Kementerian Kesehatan, Tenaga Kerja, dan Kesejahteraan Jepang menghitung alkohol dalam gram alkohol murni. Lihat rumus dan contoh untuk bir, chuhai, dan sake.',
      lead: 'Pemerintah tidak menghitung minuman dalam gelas, melainkan dalam gram alkohol murni. Inilah hitungan yang jarang diketahui.',
      sections: [
        { h: 'Apa itu «alkohol murni»?', p: [
          'Pedoman Kementerian Kesehatan, Tenaga Kerja, dan Kesejahteraan tentang minum dengan memperhatikan kesehatan menyatakan pentingnya memperhatikan jumlah alkohol murni dalam minuman dan menentukan batas diri sendiri.',
          'Rumusnya: volume (ml) × kadar alkohol (%) ÷ 100 × 0,8. Angka 0,8 adalah massa jenis alkohol.',
        ] },
        { h: 'Mari menghitung', p: [
          '500 ml bir 5% adalah 500 × 5 ÷ 100 × 0,8 = 20 g. Pedoman itu memberi angka yang sama sebagai contoh.',
          'Dengan rumus yang sama, sekaleng chuhai 350 ml 7% sekitar 19,6 g, kaleng 500 ml 7% adalah 28 g, dan satu go (180 ml) sake 15% sekitar 21,6 g. Ini nilai hasil hitungan rumus; kadar alkohol berbeda menurut produk, jadi periksa labelnya.',
        ] },
        { h: 'Pedoman dari Kementerian', p: [
          'Pedoman itu menyatakan bahwa rata-rata asupan harian 40 g alkohol murni atau lebih untuk pria, atau 20 g atau lebih untuk wanita, meningkatkan risiko penyakit akibat gaya hidup.',
          'Ini bukan garis «sampai di sini aman» dan tidak menunjukkan toleransi pribadi siapa pun. Pengaruhnya berbeda menurut usia, jenis kelamin, dan kondisi tubuh.',
        ] },
        { h: 'Yang perlu diingat penyelenggara', p: [
          'Rencana dasar nasional Jepang meminta agar orang yang biasanya tidak minum tidak didesak untuk minum.',
          'Pelecehan terkait alkohol bisa terjadi meski orangnya tidak bermaksud demikian, dan memaksa minum telah menyebabkan keracunan alkohol akut bahkan kematian. Menanyakan minuman tanpa alkohol lebih dulu membuat yang tidak minum merasa tenang, dan itu bagian dari tugas penyelenggara.',
        ] },
        { h: 'Tabel cepat: berapa gram dalam satu minuman?', p: [
          'Dengan volume dan kadar yang diasumsikan serta rumus "ml × kadar × 0,8": bir draf sedang (350 ml, 5%) 14,0 g, highball atau lemon sour (350 ml, 7%) 19,6 g, satu go sake (180 ml, 15%) 21,6 g, segelas anggur (120 ml, 12%) 11,5 g.',
          'Volume dan kadar berbeda di tiap tempat, jadi ini angka perkiraan. Meski begitu, bir dan sour sudah berbeda 1,4 kali.'
        ] },
        { h: 'Di gelas ke berapa mencapai 20 g?', p: [
          'Dengan 20 g sebagai batas, itu sekitar 1,4 bir sedang, kira-kira 1 highball atau sour, dan sake melewatinya dalam satu go saja.',
          'Tiga atau empat minuman dalam paket minum sepuasnya 2 jam menjadi sekitar 40 g, apa pun minumannya. Akan membantu jika penyelenggara membuat minuman tanpa alkohol mudah dipesan.'
        ] },
      ],
      tips: [
        { h: '«Satu gelas» bisa mengandung 1,4 kali lebih banyak', p: 'Dengan volume yang sama 500 ml, bir 5% adalah 20 g dan chuhai 7% adalah 28 g. Karena 28 ÷ 20 = 1,4, kandungan alkoholnya 1,4 kali lebih banyak. Di acara minum sepuasnya, memperhatikan kadar alkohol dan bukan jumlah gelas membantu agar tidak berlebihan.' },
        { h: 'Angka «0,8» berkaitan dengan berat', p: 'Angka 0,8 dalam rumus adalah massa jenis alkohol (beratnya dibandingkan air dengan volume sama). Gram mengukur berat alkohol, hitungan yang berbeda dari mililiter yang Anda minum.' },
      ],
      faq: [
        { q: 'Bagaimana menghitung alkohol murni?', a: 'Volume (ml) × kadar (%) ÷ 100 × 0,8. Misalnya, 500 ml bir 5% adalah 20 g.' },
        { q: 'Apakah 40 g untuk pria dan 20 g untuk wanita adalah jumlah yang aman?', a: 'Bukan. Itu rata-rata harian yang jika dicapai atau dilampaui, risiko penyakit akibat gaya hidup dikatakan meningkat. Itu bukan jumlah yang aman dan bukan toleransi pribadi.' },
        { q: 'Apa yang harus dilakukan jika ada yang tidak minum di acara?', a: 'Jangan mendesaknya minum dan pastikan ada minuman tanpa alkohol. Pengaruhnya berbeda menurut kondisi tubuh, jadi jangan pernah memaksa siapa pun.' },
        { q: 'Berapa alkohol murni dalam satu highball?', a: 'Pada 350 ml dan 7%, sekitar 19,6 g. Berubah sesuai ukuran gelas dan kadar, jadi anggap sebagai perkiraan.' },
      ],
      sources: ['Kementerian Kesehatan, Tenaga Kerja, dan Kesejahteraan: pedoman minum dengan memperhatikan kesehatan (berbahasa Jepang)'],
    },
    {
      slug: 'kousei-haibun',
      title: 'Cara membagi yang tidak habis dibagi: metode D’Hondt pemilu untuk hadiah',
      description: 'Membagi hadiah atau uang sebanding dengan ukuran kelompok hampir tidak pernah habis dibagi. Kami mencoba metode D’Hondt dan sisa terbesar yang dipakai untuk membagi kursi dalam pemilu.',
      lead: 'Anda ingin membagikan 10 hadiah bingo kepada tiga departemen yang ukurannya berbeda. Cara pembagian kursi dalam pemilu bisa membantu.',
      sections: [
        { h: 'Pemilu juga punya masalah «tidak habis dibagi»', p: [
          'Dalam perwakilan proporsional, kursi diberikan menurut suara, tetapi angkanya hampir tidak pernah habis dibagi. Karena itu dipakai cara hitung yang tetap.',
          'Majelis Rendah dan Majelis Tinggi Jepang memakai metode D’Hondt untuk kursi proporsional.',
        ] },
        { h: 'Cara kerja D’Hondt', p: [
          'Bagi jumlah tiap kelompok dengan 1, 2, 3, dan seterusnya, lalu berikan kursi kepada hasil (hasil bagi) yang terbesar sampai habis.',
          'Dalam contoh pemilu, membagikan 6 kursi kepada empat partai dengan 10.000, 4.500, 3.000, dan 1.000 suara menghasilkan 4, 1, 1, dan 0 kursi.',
        ] },
        { h: 'Membagi 10 hadiah', p: [
          'Misalkan departemen A beranggota 12 orang, B 7 orang, dan C 3 orang (total 22), dengan 10 hadiah. Dengan D’Hondt, A mendapat 6, B mendapat 3, dan C mendapat 1.',
          'Dengan metode sisa terbesar, bagi dengan jumlah orang per hadiah (22 ÷ 10 = 2,2), bagikan bilangan bulatnya, lalu berikan sisanya kepada sisa terbesar. Dalam contoh ini hasilnya juga 6 untuk A, 3 untuk B, dan 1 untuk C.',
        ] },
        { h: 'Metodenya bisa mengubah hasil', p: [
          'Metode sisa terbesar terkenal dengan efek yang aneh: menambah total bisa membuat bagian satu kelompok berkurang («paradoks Alabama»).',
          'Putuskan dan umumkan metodenya sebelum membagikan, maka tidak akan ada pertengkaran kemudian.',
        ] },
        { h: 'Hitungan kami: 5 hadiah untuk tim 6, 3, dan 1 orang', p: [
          'Dengan metode D’Hondt, tim 6 orang mendapat 4, tim 3 orang 1, dan tim 1 orang 0. Dengan metode sisa terbesar hasilnya 3, 2, dan 0. Dengan jumlah orang yang sama, bagian tim tengah berubah menurut metodenya.',
          'D’Hondt sedikit menguntungkan tim besar. Menyepakati metode lebih dulu mengurangi keluhan atas hasilnya.'
        ] },
        { h: 'Hitungan kami: membagi sisa ¥900 ke 3 departemen', p: [
          'Untuk departemen berisi 12, 7, dan 3 orang, kami membagi sembilan koin ¥100 menurut jumlah orang. D’Hondt maupun sisa terbesar sama-sama menghasilkan ¥500, ¥300, dan ¥100.',
          'Membagi secara proporsional seperti ini lebih meyakinkan departemen kecil daripada sekadar "sisanya untuk acara lanjutan tim besar".'
        ] },
      ],
      tips: [
        { h: 'D’Hondt dinamai menurut seorang sarjana Belgia', p: 'Metode ini dinamai menurut ahli hukum Belgia Victor D’Hondt. Konon ia mengusulkannya tahun 1899 dan metode ini dipakai dalam pemilu majelis rendah Belgia pada tahun berikutnya.' },
        { h: 'Bisa juga dipakai untuk sisa uang', p: 'Ketika beberapa penyelenggara berbagi kelebihan dari pembulatan ke atas ke ¥100, gagasan yang sama berlaku. Perlakukan bagian beban tiap orang seperti «suara», maka Anda punya cara membagi yang beralasan.' },
      ],
      faq: [
        { q: 'Apa itu metode D’Hondt?', a: 'Bagi jumlah tiap kelompok dengan 1, 2, 3… lalu berikan kepada hasil yang terbesar. Metode ini dipakai dalam pemilu perwakilan proporsional di Jepang.' },
        { q: 'Apa bedanya dengan metode sisa terbesar?', a: 'Sisa terbesar membagi dengan kuota standar, membagikan bilangan bulatnya, lalu memberikan sisanya kepada sisa terbesar. Hasilnya bisa sama atau berbeda.' },
        { q: 'Apa yang dilakukan jika tagihan tidak terbagi rata?', a: 'Biasanya dibulatkan ke ¥100 atau sejenisnya lalu ditentukan untuk apa sisanya. Jika sisa dibagi ke beberapa kelompok, D’Hondt dan metode serupa bisa dipakai.' },
      ],
      sources: ['Komisi Pemilihan Prefektur Shimane: pembagian kursi dengan metode D’Hondt (berbahasa Jepang)', 'Seijiyama: metode D’Hondt untuk kursi proporsional (berbahasa Jepang)', 'All About: cara kursi proporsional dibagi (berbahasa Jepang)'],
    },
    {
      slug: 'kaihi-takasugi',
      title: 'Cara mengecek apakah iuran Anda terlalu mahal: kelipatan harga dasar, angka survei, dan apa yang ditulis di undangan',
      description: 'Cara mengecek apakah iuran terlalu mahal dengan bertanya «berapa kali harga dasar?», dengan contoh hitungan. Juga survei acara kantor dan apa yang perlu ada di undangan Anda.',
      lead: 'Ketika penyelenggara menambahkan kelebihan atau diskon, jumlah yang dibayar orang lain naik sedikit. Berikut cara mengecek dengan angka apakah sudah kelewatan.',
      sections: [
        { h: 'Nilai «terlalu mahal» dari perbandingannya dengan harga dasar', p: [
          'Di sini, total biaya dibagi total jumlah orang disebut «harga dasar». Dengan melihat berapa kali harga dasar yang dibayar tiap tamu, besarnya tambahan terlihat sekilas.',
          'Kanji Warikan menampilkan peringatan ketika kelipatan ini mencapai 1,2 atau lebih. Ini pedoman yang kami tetapkan sendiri, bukan standar hukum atau survei.',
        ] },
        { h: 'Contoh: ¥30.000, 10 orang, dengan kelebihan yang berubah', p: [
          'Untuk ¥30.000 dan 10 orang (1 penyelenggara), harga dasarnya ¥30.000 ÷ 10 = ¥3.000. Jika penyelenggara tidak membayar dan kelebihannya ¥0, ¥3.000, atau ¥6.000, tiap tamu membayar ¥3.400, ¥3.700, atau ¥4.000 (dibulatkan ke atas ke ¥100).',
          'Kelipatannya 3.400 ÷ 3.000 ≈ 1,13, 3.700 ÷ 3.000 ≈ 1,23, dan 4.000 ÷ 3.000 ≈ 1,33. Bahkan dengan kelebihan nol, membuat penyelenggara tidak membayar menaikkan jumlah orang lain menjadi sekitar 1,13 kali.',
        ] },
        { h: 'Angka survei juga membantu', p: [
          'Dalam survei pring tahun 2018, iuran «yang diinginkan» rata-rata untuk acara kantor adalah ¥2.636 untuk karyawan biasa dan ¥16.186 untuk kepala departemen ke atas. Survei itu juga menunjukkan selisih besar dengan yang sebenarnya dibayar orang.',
          'Dilaporkan pula bahwa lebih dari 30% tidak puas dengan pembayaran di acara kantor. Namun survei ini berusia sekitar delapan tahun dan berbeda menurut jenis acara. Ini bukan harga pasaran sekarang, jadi anggap sebagai salah satu acuan.',
        ] },
        { h: 'Tulis rinciannya di undangan', p: [
          'Jika hanya mendengar jumlahnya, terasa mahal. Menambahkan satu baris tentang diskon penyelenggara atau untuk apa kelebihannya dipakai membuat orang lebih mudah menerimanya.',
          '«Pesan untuk peserta» di Kanji Warikan (versi Jepang) otomatis menuliskan diskon penyelenggara, satuan pembulatan, dan berapa lebih banyak dari biaya yang dikumpulkan.',
        ] },
        { h: 'Hitungan kami: keuntungan terbesar yang tetap di bawah 1,2×', p: [
          'Dengan 1 penyelenggara tanpa diskon, kami mencari keuntungan terbesar yang membuat yang lain membayar paling banyak 1,2 kali jumlah dasar: ¥6.000 untuk ¥30.000 dan 10 orang, ¥4.000 untuk ¥20.000 dan 5, ¥10.000 untuk ¥50.000 dan 10, serta ¥20.000 untuk ¥100.000 dan 20.',
          'Setiap kali hasilnya tepat 20% dari biaya. "Keuntungan penyelenggara sampai 20% dari biaya" adalah patokan praktis untuk menentukan iuran.'
        ] },
        { h: 'Cara menulis agar tak ada yang bilang "kamu ambil terlalu banyak"', p: [
          'Tambahkan rinciannya dalam kurung: "Iuran ¥3.300 (restoran ¥30.000 + ¥3.000 untuk jerih payah penyelenggara, dibagi 10)".',
          'Menyebutkannya sejak awal jauh lebih nyaman bagi semua daripada sisa uang yang ketahuan belakangan.'
        ] },
      ],
      tips: [
        { h: 'Kelebihan yang sama terasa lebih berat jika orangnya lebih sedikit', p: 'Membagi kelebihan ¥3.000 untuk 9 tamu sekitar ¥333 per orang, tetapi untuk 4 orang menjadi ¥750. Pada acara kecil, kelebihan yang sama menghasilkan kelipatan lebih besar, jadi lihat kelipatannya lebih dulu.' },
        { h: 'Kelipatan adalah tanda «hati-hati», bukan larangan', p: 'Melebihi 1,2 kali bukan berarti tidak boleh. Jika Anda sudah menjelaskan alasannya dan semua setuju, tidak masalah. Yang penting adalah menjelaskan sebelum menagih.' },
      ],
      faq: [
        { q: 'Sampai kelipatan berapa masih bisa diterima?', a: 'Tidak ada standar baku. Kanji Warikan menampilkan peringatan mulai 1,2, tetapi itu hanya pedoman. Yang penting adalah menjelaskan alasannya sebelumnya.' },
        { q: 'Apa itu harga dasar?', a: 'Total biaya dibagi total jumlah orang. Kanji Warikan membulatkannya ke atas ke satuan seperti ¥100 dan memakainya untuk menghitung kelipatan.' },
        { q: 'Berapa kelebihan yang wajar?', a: 'Tidak ada angka baku. Hitung dulu dengan kelebihan ¥0, lalu lihat berapa kali harga dasar tambahannya.' },
        { q: 'Berapa yang boleh diambil penyelenggara untuk jerih payahnya?', a: 'Tidak ada aturan. Menurut hitungan situs ini, agar yang lain membayar paling banyak 1,2 kali jumlah dasar, batas atas keuntungan adalah 20% dari biaya.' },
      ],
      sources: ['Laporan survei acara minum kantor (pring, 2018, melalui @Press; berbahasa Jepang)'],
    },
  ],
};

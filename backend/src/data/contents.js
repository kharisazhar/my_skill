// Seed content for My Skill — practical SMK (vocational) skills, in Bahasa Indonesia.
// Categories: Otomotif, Rumah, Kerajinan. Types: article | video.
// youtubeId values are sample public how-to videos; swap for your own if needed.

module.exports = [
  // ── Otomotif ────────────────────────────────────────────────
  {
    title: 'Cara Mengganti Oli Mesin Motor Sendiri di Rumah',
    slug: 'ganti-oli-motor-sendiri',
    category: 'Otomotif',
    type: 'article',
    author: 'Budi Santoso',
    thumbnailGradient: 'orange',
    readMinutes: 5,
    tags: ['motor', 'perawatan', 'oli'],
    excerpt:
      'Panduan langkah demi langkah mengganti oli mesin motor dengan aman, lengkap dengan alat yang dibutuhkan.',
    body: `Mengganti oli secara rutin adalah kunci mesin motor yang awet. Idealnya oli diganti setiap 2.000–3.000 km.

Alat yang dibutuhkan:
- Oli mesin baru (sesuai spesifikasi motor)
- Kunci ring/pas untuk baut pembuangan
- Wadah penampung oli bekas
- Corong dan kain lap

Langkah-langkah:
1. Panaskan mesin 1–2 menit agar oli lebih encer dan mudah keluar.
2. Letakkan wadah di bawah baut pembuangan, lalu buka bautnya dan tunggu oli mengalir habis.
3. Pasang kembali baut pembuangan, kencangkan secukupnya (jangan terlalu keras).
4. Isi oli baru melalui lubang pengisian menggunakan corong sesuai takaran.
5. Hidupkan mesin sebentar, lalu cek level oli melalui dipstick.

Buang oli bekas ke tempat pengumpulan limbah, jangan ke selokan. Selamat mencoba!`,
  },
  {
    title: 'Cara Mudah Mengganti Kampas Rem Cakram Motor untuk Pemula',
    slug: 'servis-rem-cakram-motor',
    category: 'Otomotif',
    type: 'video',
    author: 'Yuda Wahab',
    thumbnailGradient: 'purple',
    durationLabel: '10:12',
    youtubeId: 'YpEkHpwgNjY',
    tags: ['motor', 'rem', 'keselamatan'],
    excerpt:
      'Belajar membersihkan dan mengganti kampas rem cakram agar pengereman kembali pakem dan aman.',
    body: '',
  },
  {
    title: 'Mengenal Sistem Kelistrikan Sepeda Motor',
    slug: 'sistem-kelistrikan-motor',
    category: 'Otomotif',
    type: 'article',
    author: 'Eko Prasetyo',
    thumbnailGradient: 'blue',
    readMinutes: 7,
    tags: ['motor', 'kelistrikan', 'dasar'],
    excerpt:
      'Pahami komponen utama kelistrikan motor: aki, sekring, kiprok, dan spul, beserta fungsinya.',
    body: `Sistem kelistrikan motor terlihat rumit, padahal komponennya bisa dipelajari satu per satu.

Komponen utama:
- Aki (baterai): menyimpan dan menyediakan arus listrik.
- Sekring (fuse): pengaman jika terjadi korsleting.
- Kiprok (rectifier): mengubah arus AC dari spul menjadi DC dan mengatur tegangan.
- Spul: menghasilkan listrik saat mesin berputar.

Tips perawatan: periksa terminal aki dari karat, pastikan sekring sesuai ampere, dan jangan menambah aksesori kelistrikan berlebihan tanpa relay.`,
  },

  // ── Rumah ───────────────────────────────────────────────────
  {
    title: 'Membuat Rak Dinding Minimalis dari Kayu Palet',
    slug: 'rak-dinding-kayu-palet',
    category: 'Rumah',
    type: 'article',
    author: 'Siti Aminah',
    thumbnailGradient: 'green',
    readMinutes: 6,
    tags: ['kayu', 'furniture', 'diy'],
    excerpt:
      'Manfaatkan kayu palet bekas menjadi rak dinding minimalis yang fungsional dan estetik.',
    body: `Kayu palet bekas bisa disulap menjadi rak dinding yang keren dengan modal minim.

Bahan & alat:
- Kayu palet bekas
- Amplas, gergaji, bor, dan sekrup
- Cat kayu / pernis dan kuas
- Bracket L untuk pemasangan

Langkah:
1. Bongkar palet dan pilih papan yang masih kokoh.
2. Amplas permukaan hingga halus untuk menghindari serpihan.
3. Potong papan sesuai ukuran rak yang diinginkan.
4. Rakit papan menjadi bentuk rak, kencangkan dengan sekrup.
5. Cat atau beri pernis, keringkan, lalu pasang ke dinding dengan bracket.

Pastikan rak dipasang pada dinding yang kuat agar aman menahan beban.`,
  },
  {
    title: '4 Cara Mudah Memperbaiki Keran Air yang Bocor',
    slug: 'perbaiki-keran-bocor',
    category: 'Rumah',
    type: 'video',
    author: 'Jagoan Teknik',
    thumbnailGradient: 'teal',
    durationLabel: '08:45',
    youtubeId: 'qX-7kbwhqX8',
    tags: ['plumbing', 'perbaikan', 'hemat'],
    excerpt:
      'Keran menetes bikin boros air. Pelajari cara mengganti seal karet keran dalam 10 menit.',
    body: '',
  },
  {
    title: 'Panduan Dasar Instalasi Listrik Rumah yang Aman',
    slug: 'instalasi-listrik-rumah-aman',
    category: 'Rumah',
    type: 'article',
    author: 'Eko Prasetyo',
    thumbnailGradient: 'orange',
    readMinutes: 8,
    tags: ['listrik', 'keselamatan', 'rumah'],
    excerpt:
      'Prinsip keselamatan dasar dalam instalasi listrik rumah: kabel, MCB, grounding, dan beban.',
    body: `Instalasi listrik yang benar mencegah korsleting dan kebakaran. Berikut prinsip dasarnya.

Hal penting:
- Gunakan kabel dengan ukuran (mm2) sesuai beban.
- Pasang MCB sebagai pemutus otomatis saat kelebihan arus.
- Sediakan grounding untuk mengalirkan arus bocor ke tanah.
- Jangan menumpuk banyak steker pada satu stopkontak.

Jika ragu, selalu libatkan teknisi bersertifikat. Keselamatan lebih utama daripada menghemat biaya.`,
  },

  // ── Kerajinan ───────────────────────────────────────────────
  {
    title: 'Membuat Pot Bunga Unik dari Botol Plastik Bekas',
    slug: 'pot-bunga-botol-bekas',
    category: 'Kerajinan',
    type: 'article',
    author: 'Siti Aminah',
    thumbnailGradient: 'green',
    readMinutes: 4,
    tags: ['daur-ulang', 'dekorasi', 'ramah-lingkungan'],
    excerpt:
      'Ubah botol plastik bekas menjadi pot bunga gantung yang cantik dan ramah lingkungan.',
    body: `Daur ulang botol plastik jadi pot bunga adalah proyek kerajinan mudah untuk pemula.

Bahan:
- Botol plastik bekas (1,5 liter)
- Gunting / cutter
- Cat akrilik dan kuas
- Tali untuk gantungan

Langkah:
1. Potong botol menjadi dua, gunakan bagian bawah sebagai wadah.
2. Buat lubang kecil di dasar untuk drainase air.
3. Cat sesuai selera, bisa dibentuk karakter lucu.
4. Buat lubang di sisi atas untuk tali gantungan.
5. Isi tanah dan tanam bibit favoritmu.`,
  },
  {
    title: 'Cara Membuat Anyaman Besek dari Bambu untuk Pemula',
    slug: 'anyaman-bambu-pemula',
    category: 'Kerajinan',
    type: 'video',
    author: 'Idekreatif Craft',
    thumbnailGradient: 'purple',
    durationLabel: '15:20',
    youtubeId: 'Yq-zFMRpyz0',
    tags: ['bambu', 'anyaman', 'tradisional'],
    excerpt:
      'Teknik dasar menganyam bambu menjadi wadah serbaguna. Cocok untuk pemula yang ingin belajar.',
    body: '',
  },
  {
    title: 'Teknik Dasar Ukir Kayu untuk Hiasan Dinding',
    slug: 'ukir-kayu-hiasan-dinding',
    category: 'Kerajinan',
    type: 'article',
    author: 'Dewi Lestari',
    thumbnailGradient: 'blue',
    readMinutes: 6,
    tags: ['ukir', 'kayu', 'seni'],
    excerpt:
      'Kenali jenis pahat dan pola dasar untuk memulai seni ukir kayu sebagai hiasan dinding.',
    body: `Seni ukir kayu membutuhkan kesabaran, tetapi hasilnya sangat memuaskan.

Alat dasar:
- Set pahat ukir (penguku, penyilat, dan pengot)
- Palu kayu (ganden)
- Papan kayu lunak seperti kayu jati belanda atau mahoni

Langkah awal:
1. Gambar pola sederhana di permukaan kayu dengan pensil.
2. Mulai dari garis luar pola menggunakan pahat penyilat.
3. Bentuk kedalaman ukiran secara bertahap, jangan terburu-buru.
4. Haluskan dengan amplas dan beri finishing pernis.

Latih dulu pada kayu bekas sebelum mengerjakan proyek utama.`,
  },
];

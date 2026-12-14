export const SITE_CONFIG = {
  brandShort: 'EB',
  brandName: 'Ero Busana',
  tagline: 'Tailoring & Bespoke • Magelang',
  whatsappNumber: '6281234567890', // Ganti dengan nomor WA asli (format 62...)
  address: 'Dusun Remame RT 01 RW 13, Jumoyo, Kec. Salam, Kabupaten Magelang, Jawa Tengah',
  hoursWeekday: 'Senin – Sabtu: 08.00 – 17.00 WIB',
  hoursWeekend: 'Minggu dengan perjanjian terlebih dahulu',
  coordinates: {
    lat: -7.617632,
    lng: 110.308305
  },
  get waBaseUrl() {
    return `https://wa.me/${this.whatsappNumber}`;
  },
  get mapEmbedUrl() {
    const { lat, lng } = this.coordinates;
    return `https://maps.google.com/maps?q=${lat},${lng}&hl=id&z=17&output=embed`;
  },
  get mapPinUrl() {
    const { lat, lng } = this.coordinates;
    return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  },
  get mapDirectionsUrl() {
    const { lat, lng } = this.coordinates;
    return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  }
};

export const SERVICES_DATA = [
  {
    icon: 'crown',
    title: 'Kebaya & Gaun Pesta',
    description: 'Pembuatan kebaya modern, brokat wisuda, lamaran, hingga busana pengantin dengan detail payet dan potongan anggun.'
  },
  {
    icon: 'shirt',
    title: 'Batik & Kemeja Formal',
    description: 'Penjahitan kemeja batik motif sanggit (menyambung simetris), tunik kerja, dan busana formal pria maupun wanita.'
  },
  {
    icon: 'users',
    title: 'Seragam Keluarga & Acara',
    description: 'Pesanan seragam sarimbit keluarga, panitia pernikahan, maupun seragam kantor dengan ukuran masing-masing anggota.'
  },
  {
    icon: 'scissors',
    title: 'Permak & Fitting Ulang',
    description: 'Penyesuaian ukuran pakaian lama, pengecilan pinggang, pemotongan panjang, hingga perbaikan resleting secara rapi.'
  }
];

export const GALLERY_DATA = [
  {
    id: 1,
    category: 'batik',
    categoryLabel: 'Batik & Formal',
    title: 'Blus Batik Klasik',
    description: 'Potongan blus batik wanita dengan kerah tegak dan sambungan motif presisi.',
    image: 'assets/galeri-1.jpg',
    fallback: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 2,
    category: 'batik',
    categoryLabel: 'Batik & Formal',
    title: 'Kemeja Lurik Asimetris',
    description: 'Kemeja pria motif garis lurik cokelat dengan aksen lipatan kancing menyamping modern.',
    image: 'assets/galeri-2.jpg',
    fallback: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 3,
    category: 'kebaya',
    categoryLabel: 'Kebaya & Brokat',
    title: 'Kebaya Brokat Ivory',
    description: 'Kebaya brokat warna broken white dengan belahan depan elegan untuk acara lamaran atau wisuda.',
    image: 'assets/galeri-3.jpg',
    fallback: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 4,
    category: 'kebaya',
    categoryLabel: 'Kebaya & Brokat',
    title: 'Set Kebaya Sage Green',
    description: 'Setelan kebaya modern warna hijau sage lembut lengkap dengan furing nyaman dan rok senada.',
    image: 'assets/galeri-4.jpg',
    fallback: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=80'
  }
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Konsultasi Model',
    description: 'Kirim referensi model via WhatsApp atau bawa contoh desain langsung ke workshop kami.'
  },
  {
    number: '02',
    title: 'Pengukuran Badan',
    description: 'Pengukuran detail di lokasi atau kirim baju contoh yang ukurannya sudah paling nyaman di badan.'
  },
  {
    number: '03',
    title: 'Proses Jahit & Fitting',
    description: 'Pemotongan pola dan penjahitan teliti. Tersedia sesi coba (fitting) agar jatuh kain sempurna.'
  },
  {
    number: '04',
    title: 'Busana Siap Pakai',
    description: 'Busana disetrika uap rapi dan siap diambil sesuai jadwal acara penting Anda.'
  }
];

export const FAQ_DATA = [
  {
    question: 'Apakah kain harus membawa sendiri atau disediakan?',
    answer: 'Anda bebas membawa kain sendiri. Jika belum membeli kain, kami juga siap membantu merekomendasikan jenis dan kebutuhan meteran kain yang paling cocok dengan model busana pilihan Anda.'
  },
  {
    question: 'Berapa lama estimasi pengerjaan satu busana?',
    answer: 'Untuk kemeja atau blus standar rata-rata memakan waktu 5–7 hari kerja, sedangkan kebaya brokat atau busana pesta detail memerlukan waktu sekitar 1–2 minggu tergantung antrean.'
  },
  {
    question: 'Bagaimana jika hasil jahitan terasa kurang pas saat dicoba?',
    answer: 'Kami memberikan garansi penyesuaian (fitting) gratis hingga busana benar-benar pas dan nyaman di tubuh Anda sebelum dibawa pulang.'
  }
];
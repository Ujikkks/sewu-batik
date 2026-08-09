export const REGIONS = [
  { id: 'all', name: 'Seluruh Nusantara' },
  { id: 'semarang-jateng', name: 'Semarang & Jawa Tengah' },
  { id: 'jabar-dki', name: 'Jawa Barat & DKI Jakarta' },
  { id: 'jatim-madura', name: 'Jawa Timur & Madura' },
  { id: 'sumatera', name: 'Pulau Sumatera' },
  { id: 'kalimantan', name: 'Pulau Kalimantan' },
  { id: 'sulawesi-papua', name: 'Sulawesi & Papua' }
];

export const BATIK_MOTIFS = [
  {
    id: 'batik-semarangan',
    name: 'Batik Semarangan (Warag Ngendog & Asem)',
    regionId: 'semarang-jateng',
    province: 'Kota Semarang, Jawa Tengah',
    tagline: 'Simbol Keharmonisan Akulturasi Budaya Semarang',
    history: 'Batik Semarangan memiliki ciri khas ragam hias fauna dan flora khas Semarang seperti Warag Ngendog (makhluk mitologi perpaduan Jawa, Arab, dan Tionghoa) serta buah Asem Arang yang menggambarkan asal-usul nama Kota Semarang.',
    meaning: 'Menggambarkan kerukunan umat beragama, akulturasi etnis, serta semangat pantang menyerah masyarakat pesisir Semarang.',
    technique: 'Batik Tulis & Cap Colet Pewarnaan Cerah',
    colors: ['Gold Terra', 'Deep Indigo', 'Crimson Red'],
    badge: 'Tuan Rumah Pameran',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80',
    details: {
      philosophy: 'Pola geometris berpadu lengkungan dinamis mencerminkan laut pesisir dan pelabuhan bersejarah Tanjung Emas.',
      masterArtisan: 'Komunitas Pengrajin Batik Kampung Batik Semarang',
      rarity: 'Edisi Khusus Pameran Lawang Sewu'
    }
  },
  {
    id: 'batik-parang-rusak',
    name: 'Batik Parang Rusak Barong',
    regionId: 'semarang-jateng',
    province: 'Surakarta & Yogyakarta',
    tagline: 'Motif Bangsawan & Perjuangan Tanpa Henti',
    history: 'Pola ombak bergulung menyerupai huruf S yang diciptakan oleh Sultan Agung Mataram saat bertapa di Pantai Selatan.',
    meaning: 'Perjuangan mengendalikan hawa nafsu dan keteguhan hati dalam menghadapi tantangan hidup.',
    technique: 'Batik Tulis Halus 1000 Malam',
    colors: ['Sogan Gold', 'Classic Brown', 'Warm Cream'],
    badge: 'Pusaka Heritage',
    image: 'https://images.unsplash.com/photo-1606744837616-56c9a5c6a6eb?auto=format&fit=crop&w=800&q=80',
    details: {
      philosophy: 'Pola tak terputus melambangkan jalinan silaturahmi yang tiada putus.',
      masterArtisan: 'Maestro Batik Keraton Solo',
      rarity: 'Masterpiece 1948'
    }
  },
  {
    id: 'batik-mega-mendung',
    name: 'Batik Mega Mendung',
    regionId: 'jabar-dki',
    province: 'Cirebon, Jawa Barat',
    tagline: 'Awan Sejuk Pembawa Kedamaian',
    history: 'Mahakarya Batik Cirebon yang dipengaruhi oleh budaya Tionghoa melalui pernikahan Sunan Gunung Jati dengan Putri Ong Tien Nio.',
    meaning: 'Awan yang menyejukkan hati, mengajarkan kepemimpinan yang tenang, sabar, dan menaungi rakyat.',
    technique: 'Batik Tulis Gradasi 7 Lapis Warna',
    colors: ['Royal Blue', 'Cyan Glow', 'Deep Navy'],
    badge: 'Ikonik West Java',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    details: {
      philosophy: 'Gradasi 7 garis biru mewakili 7 lapisan langit dan ketulusan jiwa.',
      masterArtisan: 'Kasepuhan Cirebon Master Weavers',
      rarity: 'Koleksi Museum UNESCO'
    }
  },
  {
    id: 'batik-gentongan-madura',
    name: 'Batik Gentongan Madura',
    regionId: 'jatim-madura',
    province: 'Bangkalan, Madura, Jawa Timur',
    tagline: 'Keberanian Warna Alami Pesisir',
    history: 'Dinamakan Gentongan karena kain dicelup dan direndam di dalam gentong gerabah raksasa selama berbulan-bulan untuk menghasilkan warna yang sangat tahan puluhan tahun.',
    meaning: 'Keteguhan, ketahanan, dan ketegasan karakter masyarakat Madura yang berani dan jujur.',
    technique: 'Pencelupan Gentong Alami (6-12 Bulan)',
    colors: ['Fire Red', 'Sunny Amber', 'Emerald Green'],
    badge: 'Pewarnaan Langka',
    image: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80',
    details: {
      philosophy: 'Makin lama dicuci, warna batik gentongan makin bersinar terang.',
      masterArtisan: 'Ibu-ibu Pengrajin Tanjungan Madura',
      rarity: 'Proses Rerata 1 Tahun'
    }
  },
  {
    id: 'batik-besurek',
    name: 'Batik Kaligrafi Besurek',
    regionId: 'sumatera',
    province: 'Bengkulu, Sumatera',
    tagline: 'Perpaduan Seni Kaligrafi & Bunga Rafflesia',
    history: 'Besurek berarti "bersurat" atau menulis. Motif ini menggabungkan seni kaligrafi Arab melayu yang indah dengan flora endemik Bunga Rafflesia Arnoldii.',
    meaning: 'Ketaatan spiritual, penghormatan pada alam, dan keindahan sastra melayu.',
    technique: 'Batik Tulis Tinta Mas & Indigo',
    colors: ['Antique Gold', 'Black Velvet', 'Crimson'],
    badge: 'Sumatera Pride',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80',
    details: {
      philosophy: 'Harmoni antara iman spiritual dan kelestarian flora langka Sumatera.',
      masterArtisan: 'Sanggar Besurek Bengkulu',
      rarity: 'Koleksi Emas'
    }
  },
  {
    id: 'batik-sasirangan',
    name: 'Batik Sasirangan Banjar',
    regionId: 'kalimantan',
    province: 'Banjarmasin, Kalimantan Selatan',
    tagline: 'Kain Jelujur Pelindung & Penyembuh',
    history: 'Warisan kerajaan Banjar sejak abad ke-12. Sasirangan dibuat dengan teknik jelujur ikat jelujur khusus (*shibori* khas Kalimantan).',
    meaning: 'Perlindungan dari marabahaya, kedamaian rumah tangga, dan keberkahan.',
    technique: 'Tusuk Jelujur & Ikat Celup Alami',
    colors: ['Turquoise', 'Golden Yellow', 'Warm Ruby'],
    badge: 'Etnik Kalimantan',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
    details: {
      philosophy: 'Setiap tusukan jelujur melambangkan doa-doa keselamatan dari sang pembuat.',
      masterArtisan: 'Pusat Sasirangan Sungai Martapura',
      rarity: 'Pewarna Akar Kayu Alami'
    }
  },
  {
    id: 'batik-cendrawasih',
    name: 'Batik Cendrawasih Papua',
    regionId: 'sulawesi-papua',
    province: 'Jayapura, Papua',
    tagline: 'Pesona Burung Surga & Ukiran Asmat',
    history: 'Menggabungkan keindahan burung Cendrawasih dan garis ukiran etnik khas suku Asmat serta tifa dalam balutan kain batik modern.',
    meaning: 'Kebebasan, kemegahan alam tanah Papua, dan penghormatan pada leluhur.',
    technique: 'Batik Cap & Tulis Colet Cerah',
    colors: ['Sunset Orange', 'Forest Green', 'Sun Gold'],
    badge: 'Mahakarya Timur',
    image: 'https://images.unsplash.com/photo-1576014131693-5702d3902787?auto=format&fit=crop&w=800&q=80',
    details: {
      philosophy: 'Siluet Burung Cendrawasih yang terbang bebas melambangkan cita-cita luhur.',
      masterArtisan: 'Sanggar Batik Port Numbay',
      rarity: 'Edisi Kolektor'
    }
  },
  {
    id: 'batik-ondel-ondel',
    name: 'Batik Ondel-Ondel & Monas',
    regionId: 'jabar-dki',
    province: 'DKI Jakarta',
    tagline: 'Keceriaan Budaya Betawi Pesisir',
    history: 'Batik khas Betawi yang menampilkan maskot ikonik Ondel-Ondel, Monumen Nasional, serta ragam flora Tanjung Rasamala.',
    meaning: 'Kegembiraan, ketahanan kota metropolitan, dan kehangatan kebudayaan Betawi.',
    technique: 'Batik Cap Modern & Colet Warna Kontras',
    colors: ['Bright Red', 'Yellow Amber', 'Cobalt Blue'],
    badge: 'Betawi Vibrant',
    image: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&w=800&q=80',
    details: {
      philosophy: 'Warna-warni berani mencerminkan keterbukaan masyarakat Jakarta.',
      masterArtisan: 'Kampung Batik Terogong Jakarta',
      rarity: 'Kontemporer'
    }
  }
];

export const LAWANG_SEWU_ZONES = [
  {
    id: 'zone-a',
    code: 'ZONA A',
    title: 'Selasar Pintu Seribu (Heritage Gallery)',
    subTitle: 'Lorong Bersejarah Main Archway',
    description: 'Menampilkan 50+ Batik Klasik Pusaka dari Keraton Jawa dan koleksi langka abad ke-19 di sepanjang koridor lengkung ikonik Lawang Sewu.',
    highlights: ['Batik Parang Rusak Barong 1890', 'Lampu Kristal Heritage', 'Stained Glass Installation'],
    badge: 'Zona Utama'
  },
  {
    id: 'zone-b',
    code: 'ZONA B',
    title: 'Ruang Kaca Patri (Modern & Digital Batik Art)',
    subTitle: 'Lantai 2 Gedung A',
    description: 'Eksperimen visual batik dalam bentuk pemetaan cahaya digital (Projection Mapping) pada panel kaca patri bersejarah Lawang Sewu.',
    highlights: ['Immersive Light & Batik Show', 'Interaktif Canting VR', 'Digital Fabric Installation'],
    badge: 'Zona Inovasi'
  },
  {
    id: 'zone-c',
    code: 'ZONA C',
    title: 'Courtyard Night Fashion Runway',
    subTitle: 'Taman Tengah Lawang Sewu',
    description: 'Panggung peragaan busana batik di bawah lampu gantung emas hangat dan langit malam Semarang, menampilkan desainer nasional.',
    highlights: ['Fashion Show 20 Desainer Top', 'Live Orchestra Jawa Modern', 'VIP Lounge Pavilion'],
    badge: 'Zona Pertunjukan'
  },
  {
    id: 'zone-d',
    code: 'ZONA D',
    title: 'Masterclass Canting & Kuliner Semarang',
    subTitle: 'Gedung B & Halaman Selatan',
    description: 'Tempat pengunjung belajar mencanting batik tulis secara langsung dari empu batik serta menikmati kuliner legendaris Semarang.',
    highlights: ['Workshop Canting Gratis', 'Sentra Kuliner Lumpia & Wingko', 'Batik Craft Souvenir Bazaar'],
    badge: 'Zona Edukasi & Kuliner'
  }
];

export const EVENT_SCHEDULE = [
  {
    day: 'Hari 1',
    date: 'Jumat, 20 November 2026',
    title: 'Grand Opening & Heritage Symphony',
    activities: [
      { time: '09:00 - 11:30', title: 'Seremoni Pembukaan SewuBatik oleh Walikota Semarang & Menteri Kemenparekraf', category: 'Opening', zone: 'Zona C Courtyard' },
      { time: '13:30 - 15:30', title: 'Talkshow Heritage: Akulturasi Budaya Semarang dalam Lembar Batik', category: 'Talkshow', zone: 'Zona A Heritage Gallery' },
      { time: '19:00 - 21:30', title: 'Night Fashion Walk: "Seribu Pintu, Seribu Motif" oleh Desainer Senior', category: 'Fashion', zone: 'Zona C Courtyard' }
    ]
  },
  {
    day: 'Hari 2',
    date: 'Sabtu, 21 November 2026',
    title: 'Nusantara Masterclass & Live Canting',
    activities: [
      { time: '10:00 - 12:00', title: 'Masterclass Canting Tulis bersama Maestro Batik Solo & Cirebon', category: 'Masterclass', zone: 'Zona D Masterclass' },
      { time: '14:00 - 16:30', title: 'Workshop Pewarnaan Alami Tumbuhan (Indigo & Kayu Tinggi)', category: 'Masterclass', zone: 'Zona D Masterclass' },
      { time: '19:30 - 21:00', title: 'Pertunjukan Live Light Projection Batik pada Dinding Lawang Sewu', category: 'Show', zone: 'Zona B Kaca Patri' }
    ]
  },
  {
    day: 'Hari 3',
    date: 'Minggu, 22 November 2026',
    title: 'Youth Batik Runway & Digital Art',
    activities: [
      { time: '10:00 - 13:00', title: 'Lomba Desain Batik Muda Semarang & Demo Batik Digital 3D', category: 'Contest', zone: 'Zona B Kaca Patri' },
      { time: '15:00 - 17:00', title: 'Parade Busana Batik Pesisiran & Street Fashion Walk', category: 'Fashion', zone: 'Zona C Courtyard' },
      { time: '19:00 - 21:00', title: 'Konser Musik Gamelan Fusion & Acoustic Night', category: 'Music', zone: 'Zona C Courtyard' }
    ]
  },
  {
    day: 'Hari 4',
    date: 'Senin, 23 November 2026',
    title: 'UNESCO Heritage & Export Forum',
    activities: [
      { time: '09:30 - 12:00', title: 'Seminar Internasional: Pelestarian Batik Nusantara sebagai World Heritage', category: 'Talkshow', zone: 'Zona A Heritage Gallery' },
      { time: '14:00 - 17:00', title: 'Business Matching: Pengrajin Batik Lokal x Buyer Mancanegara', category: 'Business', zone: 'Zona B Kaca Patri' }
    ]
  },
  {
    day: 'Hari 5',
    date: 'Selasa, 24 November 2026',
    title: 'Awarding Night & Closing Ceremony',
    activities: [
      { time: '15:00 - 17:00', title: 'Lelang Batik Rare Collection untuk Amal Pemuda Pengrajin', category: 'Auction', zone: 'Zona A Heritage Gallery' },
      { time: '19:00 - 22:00', title: 'Malam Penganugerahan SewuBatik Awards 2026 & Fireworks', category: 'Closing', zone: 'Zona C Courtyard' }
    ]
  }
];

export const TICKET_PACKAGES = [
  {
    id: 'ticket-regular',
    title: 'Pintu Reguler Pass',
    price: 35000,
    period: 'Per Orang / Hari',
    badge: 'Paling Populer',
    features: [
      'Akses Masuk Seluruh Zona Pameran Lawang Sewu',
      'E-Catalog Motif Batik Nusantara PDF',
      'Akses Pertunjukan Night Light Projection',
      'Voucher Kuliner Semarang Rp 10.000'
    ],
    isPopular: true
  },
  {
    id: 'ticket-vip',
    title: 'Pintu VIP Heritage Pass',
    price: 120000,
    period: 'Per Orang / Hari',
    badge: 'Pengalaman Eksklusif',
    features: [
      'Semua Fasilitas Reguler Pass',
      'Kursi Depan VIP Front-Row Night Fashion Show',
      'Akses VIP Lounge Heritage dengan Refreshment Teh Klasik',
      'Souvenir Kain Batik Canting Tulis Asli Semarang',
      'Fast-Track Jalur Khusus Pintu Lawang Sewu'
    ],
    isPopular: false
  },
  {
    id: 'ticket-masterclass',
    title: 'Pass Masterclass Canting',
    price: 175000,
    period: 'Per Pasangan / Workshop Session',
    badge: 'Termasuk Alat & Kain',
    features: [
      'Tiket Masuk Pameran 2 Orang',
      'Bahan Kain Sutra, Canting Brass, & Malam Alami',
      'Pendampingan Langsung oleh Maestro Pengrajin Batik',
      'Hasil Batik Canting Karya Sendiri Boleh Dibawa Pulang',
      'Sertifikat Peserta Workshop SewuBatik 2026'
    ],
    isPopular: false
  }
];

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: 'Warna favorit apa yang paling menggambarkan energi dan gaya Anda?',
    options: [
      { text: 'Emas hangat, cokelat sogan, dan warna bumi yang berkelas', motifId: 'batik-parang-rusak' },
      { text: 'Biru langit, navy mendalam, dan warna kedamaian', motifId: 'batik-mega-mendung' },
      { text: 'Warna cerah pesisir, merah ceria, dan kuning keemasan khas Semarang', motifId: 'batik-semarangan' },
      { text: 'Etnik bold, hijau zamrud, dan warna keanekaragaman alam', motifId: 'batik-cendrawasih' }
    ]
  },
  {
    id: 2,
    question: 'Suasana lingkungan atau gaya hidup mana yang paling Anda sukai?',
    options: [
      { text: 'Gaya klasik, menghargai tradisi, dan penuh ketenangan', motifId: 'batik-parang-rusak' },
      { text: 'Senang berpikir jernih, tenang menghadapi masalah, dan mendamaikan', motifId: 'batik-mega-mendung' },
      { text: 'Ramah, terbuka dengan budaya baru, dan bersemangat', motifId: 'batik-semarangan' },
      { text: 'Bebas, menyukai petualangan alam, dan berani tampil beda', motifId: 'batik-cendrawasih' }
    ]
  },
  {
    id: 3,
    question: 'Apa impian atau tujuan terbesar Anda saat berkunjung ke Pameran SewuBatik?',
    options: [
      { text: 'Mempelajari nilai filosofi mendalam dari warisan leluhur', motifId: 'batik-parang-rusak' },
      { text: 'Menikmati keindahan visual seni modern dan relaksasi', motifId: 'batik-mega-mendung' },
      { text: 'Merasakan keramaian budaya Semarang dan wisata kuliner', motifId: 'batik-semarangan' },
      { text: 'Mengoleksi batik etnik langka dari pulau-pulau di Indonesia', motifId: 'batik-cendrawasih' }
    ]
  }
];

export type Article = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  image: number; // nomor gambar di /assets/artikel
  keywords: string[];
  date: string; // ISO
  readMin: number;
  relatedProducts: string[];
  sections: { h: string; p: string[]; list?: string[] }[];
};

const DATE = "2026-12-10";

export const ARTICLES: Article[] = [
  {
    slug: "panduan-memilih-forklift-gudang-proyek",
    title: "Panduan Memilih Forklift untuk Kebutuhan Gudang dan Proyek",
    metaTitle: "Cara Memilih Forklift Gudang dan Proyek | ARVANTA EQUIPMENT",
    metaDescription:
      "Cara memilih forklift: kapasitas, tinggi angkat, tenaga diesel, elektrik atau LPG, kondisi lantai, dan perbandingan sewa vs beli untuk gudang dan proyek.",
    excerpt: "Kapasitas, tinggi angkat, jenis tenaga, dan kondisi lantai: empat hal utama sebelum Anda memilih atau menyewa forklift.",
    image: 2,
    keywords: ["cara memilih forklift", "sewa forklift", "forklift untuk gudang", "forklift diesel atau elektrik", "rental forklift"],
    date: DATE,
    readMin: 6,
    relatedProducts: ["sewa-forklift", "sewa-wheel-loader", "sewa-dump-truck"],
    sections: [
      {
        h: "Mulai dari beban dan tinggi angkat",
        p: [
          "Langkah pertama memilih forklift adalah mengetahui beban terberat yang akan diangkat dan setinggi apa beban itu harus ditempatkan. Kapasitas angkat forklift berkurang ketika beban diangkat lebih tinggi atau titik berat beban lebih jauh dari garpu, sehingga angka kapasitas nominal saja tidak cukup untuk dijadikan patokan.",
          "Catat berat pallet terberat, dimensi barang, dan tinggi rak atau tumpukan paling atas. Informasi ini membuat diskusi dengan penyedia sewa jauh lebih cepat dan hasilnya lebih akurat.",
        ],
      },
      {
        h: "Pilih jenis tenaga sesuai area kerja",
        p: ["Jenis tenaga memengaruhi kenyamanan kerja, biaya operasional, dan keselamatan, terutama di ruang tertutup."],
        list: [
          "Diesel: umum untuk area terbuka dan beban berat, tangguh di permukaan kurang rata.",
          "Elektrik: senyap dan tanpa emisi gas buang, cocok untuk gudang dalam ruangan dengan lantai rata.",
          "LPG atau bensin: fleksibel untuk pekerjaan indoor maupun outdoor.",
        ],
      },
      {
        h: "Periksa kondisi lantai, lorong, dan akses",
        p: [
          "Forklift yang tepat di atas kertas bisa gagal di lapangan jika lorong terlalu sempit, pintu terlalu rendah, atau permukaan terlalu lunak. Ukur lebar lorong dan tinggi pintu, lalu periksa apakah lantai rata dan cukup kuat menahan berat unit beserta muatannya.",
          "Untuk proyek di luar ruangan, perhatikan apakah permukaan berbatu, berlumpur, atau bergelombang karena hal tersebut memengaruhi pilihan ban dan jenis forklift.",
        ],
      },
      {
        h: "Sewa atau beli?",
        p: [
          "Menyewa masuk akal bila kebutuhan bersifat sementara, musiman, atau Anda ingin mencoba jenis unit sebelum memutuskan investasi. Membeli lebih relevan bila forklift dipakai hampir setiap hari dalam jangka panjang dan Anda siap menanggung perawatan serta operator tetap.",
          "Bandingkan total biaya, bukan hanya harga per bulan: perawatan, suku cadang, operator, dan waktu henti ikut menentukan.",
        ],
      },
      {
        h: "Keselamatan operator",
        p: ["Forklift harus dioperasikan oleh personel yang kompeten dan memenuhi ketentuan K3 yang berlaku di lokasi Anda. Pastikan jalur kerja jelas, pejalan kaki terpisah dari jalur forklift, dan muatan tidak melebihi batas yang dianjurkan."],
      },
    ],
  },
  {
    slug: "hal-perlu-diperhatikan-sebelum-menyewa-crane",
    title: "Hal yang Perlu Diperhatikan Sebelum Menyewa Crane",
    metaTitle: "Sebelum Menyewa Crane: Checklist Lengkap | ARVANTA EQUIPMENT",
    metaDescription:
      "Checklist sewa crane: berat beban, radius kerja, tinggi angkat, daya dukung tanah, lifting plan, dan keselamatan K3 untuk proyek Anda.",
    excerpt: "Berat beban, radius, tinggi angkat, dan kondisi tanah menentukan crane yang tepat. Ini checklist lengkap sebelum Anda menyewa.",
    image: 3,
    keywords: ["sewa crane", "tips menyewa crane", "kapasitas crane", "lifting plan", "rental crane proyek"],
    date: DATE,
    readMin: 6,
    relatedProducts: ["sewa-crane", "sewa-bore-pile", "sewa-skylift"],
    sections: [
      {
        h: "Kapasitas bergantung pada radius, bukan hanya berat",
        p: [
          "Kesalahan umum saat menyewa crane adalah hanya melihat berat beban. Kapasitas crane menurun ketika radius kerja membesar, sehingga crane yang kuat di radius dekat bisa tidak mampu mengangkat beban yang sama pada jarak yang lebih jauh. Karena itu, siapkan tiga data sekaligus: berat beban (termasuk sling dan perlengkapan angkat), radius kerja, dan tinggi angkat.",
        ],
      },
      {
        h: "Daya dukung tanah dan area kerja",
        p: [
          "Crane memberi tekanan besar ke tanah, terutama pada titik tumpu outrigger atau track. Tanah lunak, timbunan baru, atau area di dekat galian dapat berbahaya. Tanyakan kebutuhan alas (matras) dan pastikan area pengangkatan serta jalur masuk cukup luas.",
        ],
      },
      {
        h: "Rencana pengangkatan (lifting plan)",
        p: ["Untuk pengangkatan berisiko tinggi, susun rencana pengangkatan yang memuat posisi crane, urutan kerja, titik angkat, komunikasi, dan batas cuaca. Rencana ini membantu semua pihak memahami peran dan batasan sebelum beban terangkat."],
        list: [
          "Posisi crane dan jalur gerak beban",
          "Titik dan perlengkapan angkat yang digunakan",
          "Personel dan sinyal komunikasi",
          "Batas kondisi cuaca, terutama angin",
        ],
      },
      {
        h: "Hambatan di sekitar lokasi",
        p: ["Periksa kabel listrik, bangunan, pohon, dan struktur lain di sekitar area kerja. Jarak aman dari jaringan listrik harus dijaga, dan jalur akses unit harus dapat dilalui kendaraan berat."],
      },
      {
        h: "Operator dan keselamatan",
        p: ["Pengangkatan sebaiknya dilakukan oleh personel yang memenuhi ketentuan K3 yang berlaku. Tanyakan kepada penyedia sewa bagaimana opsi operator dan pendukung lapangan diatur, lalu pastikan dicantumkan dalam penawaran."],
      },
    ],
  },
  {
    slug: "perbedaan-excavator-dan-bulldozer",
    title: "Perbedaan Excavator dan Bulldozer serta Kegunaannya",
    metaTitle: "Perbedaan Excavator dan Bulldozer | ARVANTA EQUIPMENT",
    metaDescription:
      "Apa beda excavator dan bulldozer? Pahami fungsi dan kapan memakai masing-masing untuk galian, land clearing, dan perataan lahan.",
    excerpt: "Excavator menggali dan memuat, bulldozer mendorong dan meratakan. Kenali perbedaannya agar tidak salah sewa alat.",
    image: 4,
    keywords: ["perbedaan excavator dan bulldozer", "fungsi excavator", "fungsi bulldozer", "sewa excavator", "sewa bulldozer"],
    date: DATE,
    readMin: 5,
    relatedProducts: ["sewa-excavator", "sewa-bulldozer", "sewa-wheel-loader"],
    sections: [
      {
        h: "Cara kerja yang berbeda",
        p: [
          "Excavator memiliki boom, arm, dan bucket pada bodi yang dapat berputar. Gerakan utamanya adalah menggali, mengangkat, lalu menuang material, sehingga ia unggul untuk galian dan pemuatan ke dump truck.",
          "Bulldozer memiliki blade lebar di depan dan bergerak maju mendorong material. Fungsinya adalah mendorong, menyebar, dan meratakan tanah atau material lain, termasuk membuka lahan.",
        ],
      },
      {
        h: "Kapan memilih excavator",
        p: ["Pilih excavator bila Anda perlu mengambil material dari satu titik lalu memindahkannya ke titik lain."],
        list: [
          "Galian pondasi, parit, dan saluran drainase",
          "Memuat tanah atau batu ke dump truck",
          "Pekerjaan dengan attachment seperti breaker",
          "Area sempit dengan mini excavator",
        ],
      },
      {
        h: "Kapan memilih bulldozer",
        p: ["Pilih bulldozer bila pekerjaan didominasi pendorongan dan perataan di area luas."],
        list: [
          "Land clearing dan pembukaan lahan",
          "Perataan permukaan kasar dan timbunan",
          "Pembuatan jalan kerja sementara",
          "Medan lunak, miring, atau tidak rata",
        ],
      },
      {
        h: "Sering dipakai bersama",
        p: [
          "Di proyek nyata, kedua alat ini sering saling melengkapi: bulldozer membuka dan meratakan lahan, excavator menggali, dan dump truck mengangkut hasil galian. Jika ragu, ceritakan jenis pekerjaan, luas lahan, dan kondisi tanah, lalu diskusikan kombinasi alat yang paling efisien.",
        ],
      },
    ],
  },
  {
    slug: "persiapan-lokasi-sebelum-menggunakan-bore-pile",
    title: "Persiapan Lokasi Sebelum Menggunakan Bore Pile",
    metaTitle: "Persiapan Lokasi Bore Pile | ARVANTA EQUIPMENT",
    metaDescription:
      "Checklist persiapan lokasi bore pile: data tanah, akses rig, area kerja, pengelolaan lumpur bor, tulangan, pengecoran, dan koordinasi dengan tim proyek.",
    excerpt: "Data tanah, akses rig, dan pengelolaan lumpur bor menentukan kelancaran pekerjaan pondasi dalam. Siapkan dari awal.",
    image: 5,
    keywords: ["bore pile", "persiapan lokasi bore pile", "sewa bore pile", "pondasi bore pile", "pondasi dalam"],
    date: DATE,
    readMin: 5,
    relatedProducts: ["sewa-bore-pile", "sewa-crane", "sewa-excavator"],
    sections: [
      {
        h: "Pastikan data tanah tersedia",
        p: ["Bore pile dirancang berdasarkan kondisi tanah. Hasil penyelidikan tanah (misalnya sondir atau SPT) dari konsultan membantu menentukan diameter, kedalaman, dan metode pengeboran. Tanpa data ini, risiko perubahan di lapangan menjadi lebih besar."],
      },
      {
        h: "Siapkan akses dan area kerja rig",
        p: [
          "Rig bor adalah unit tinggi dan berat. Pastikan akses masuk dapat dilalui, tanah cukup kuat menopang, dan ada ruang manuver. Area juga diperlukan untuk penyimpanan tulangan, pengelolaan galian, dan akses truk beton.",
        ],
        list: [
          "Jalur masuk dan tinggi bebas dari kabel atau hambatan",
          "Permukaan kerja rata dan padat",
          "Area stok tulangan dan perlengkapan",
          "Akses truk readymix saat pengecoran",
        ],
      },
      {
        h: "Rencanakan pengelolaan lumpur dan limbah",
        p: ["Pengeboran menghasilkan tanah galian dan, pada kondisi tertentu, lumpur bor. Siapkan kolam penampung atau jalur pembuangan, serta rencana pengangkutan limbah agar area kerja tetap bersih dan aman."],
      },
      {
        h: "Koordinasikan jadwal dan mutu",
        p: ["Sinkronkan jadwal pengeboran, pemasangan tulangan, pengecoran, dan pengujian dengan tim proyek. Libatkan pihak yang kompeten untuk pengawasan teknis dan mutu agar setiap titik pondasi sesuai desain."],
      },
    ],
  },
  {
    slug: "tips-memilih-rental-alat-berat-proyek-konstruksi",
    title: "Tips Memilih Rental Alat Berat untuk Proyek Konstruksi",
    metaTitle: "Tips Memilih Rental Alat Berat Proyek | ARVANTA EQUIPMENT",
    metaDescription:
      "Tips memilih rental alat berat: kejelasan penawaran, ketersediaan unit, operator, mobilisasi, dan keselamatan agar proyek konstruksi lancar.",
    excerpt: "Dari kejelasan penawaran hingga mobilisasi dan keselamatan, ini hal yang perlu Anda bandingkan sebelum memilih rental alat berat.",
    image: 6,
    keywords: ["rental alat berat", "sewa alat berat", "memilih rental alat berat", "sewa alat berat proyek konstruksi", "tips sewa alat berat"],
    date: DATE,
    readMin: 6,
    relatedProducts: ["sewa-excavator", "sewa-dump-truck", "sewa-crane"],
    sections: [
      {
        h: "Jelaskan kebutuhan Anda sejelas mungkin",
        p: ["Penawaran yang baik lahir dari informasi yang baik. Siapkan jenis pekerjaan, lokasi, tanggal mulai, perkiraan durasi, dan kondisi lapangan. Semakin lengkap, semakin tepat unit yang ditawarkan."],
      },
      {
        h: "Bandingkan kejelasan penawaran",
        p: ["Jangan hanya membandingkan angka. Periksa apakah penawaran menjelaskan unit, skema sewa, operator, mobilisasi, bahan bakar, dan tanggung jawab masing-masing pihak."],
        list: [
          "Unit dan perlengkapan yang termasuk",
          "Skema sewa (harian, mingguan, bulanan, atau proyek)",
          "Operator dan pendukung lapangan",
          "Mobilisasi dan demobilisasi",
          "Syarat dan ketentuan sewa",
        ],
      },
      {
        h: "Konfirmasi ketersediaan dan jadwal",
        p: ["Alat yang cocok tidak berguna jika tidak tersedia pada jadwal Anda. Minta konfirmasi tertulis mengenai ketersediaan unit dan tanggal pengiriman, terutama untuk proyek dengan tenggat ketat."],
      },
      {
        h: "Perhatikan keselamatan dan kelayakan unit",
        p: ["Tanyakan bagaimana kondisi unit diperiksa sebelum dikirim dan bagaimana ketentuan keselamatan kerja diatur. Operator dan pelaksana lapangan perlu memenuhi ketentuan K3 yang berlaku."],
      },
      {
        h: "Nilai komunikasi sejak awal",
        p: ["Respons dan ketelitian penyedia saat konsultasi sering mencerminkan layanan selama sewa berlangsung. Pilih mitra yang menjelaskan dengan terbuka, mengonfirmasi detail, dan tidak menjanjikan hal yang tidak dapat dipenuhi."],
      },
    ],
  },
];

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);

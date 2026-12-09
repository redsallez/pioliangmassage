// All brand details and page copy for the site live here.
export const brand = {
  name: "Pioliang Spa & Massage",
  area: "Jakarta & Tangerang",
  phoneDisplay: "+62 882-8630-8008",
  phoneHref: "tel:+6288286308008",
  whatsappNumber: "6288286308008",
} as const;

export function whatsappLink(message?: string) {
  const text =
    message ??
    `Halo ${brand.name}, saya ingin memesan layanan pijat. Mohon info jadwal yang tersedia.`;
  return `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export type NavEntry = { label: string; sub?: readonly string[] };
export type NavGroup = { title?: string; items: readonly NavEntry[] };
export type NavItem = { label: string; current?: boolean; groups?: readonly NavGroup[] };

// Menu items are display-only for now: their pages do not exist yet.
export const mainNav: readonly NavItem[] = [
  { label: "Beranda", current: true },
  {
    label: "Layanan",
    groups: [
      {
        title: "Pijat Tubuh (Body Massage)",
        items: [
          { label: "Full Body Massage" },
          { label: "Traditional / Javanese & Balinese Massage" },
          { label: "Swedish Massage" },
          { label: "Deep Tissue Massage" },
          { label: "Sport Massage" },
          { label: "Thai Massage" },
        ],
      },
      {
        title: "Perawatan Khusus & Spa",
        items: [
          { label: "Hot Stone Massage" },
          { label: "Aromaterapi" },
          { label: "Lulur & Body Scrub" },
          { label: "Prenatal Massage (Ibu Hamil)" },
          { label: "Couple Massage" },
        ],
      },
      {
        title: "Refleksi & Terapi Tradisional",
        items: [
          { label: "Reflexology" },
          { label: "Foot Reflexology" },
          { label: "Face Acupressure" },
          { label: "Scrape / Kerikan" },
        ],
      },
    ],
  },
  {
    label: "Area Layanan",
    groups: [
      {
        title: "Jabodetabek",
        items: [
          {
            label: "Jakarta",
            sub: ["Pusat", "Selatan", "Barat", "Timur", "Utara", "Kemang", "Senayan", "Blok M"],
          },
          { label: "Tangerang" },
          { label: "Serpong" },
          { label: "Bekasi" },
          { label: "Cikarang" },
          { label: "Depok" },
          { label: "Cibubur" },
          { label: "Bogor" },
        ],
      },
      {
        title: "Jawa Barat & Jawa Tengah",
        items: [
          { label: "Bandung", sub: ["Lembang", "Buah Batu", "Setiabudi"] },
          { label: "Yogyakarta", sub: ["Seturan", "Jalan Kaliurang", "Bantul", "Kotabaru"] },
        ],
      },
      {
        title: "Jawa Timur",
        items: [{ label: "Surabaya", sub: ["Timur", "Selatan"] }, { label: "Sidoarjo" }],
      },
      {
        title: "Bali & Luar Jawa",
        items: [
          {
            label: "Bali",
            sub: [
              "Seminyak",
              "Canggu",
              "Kerobokan",
              "Kuta",
              "Ubud",
              "Jimbaran",
              "Nusa Dua",
              "Tanjung Benoa",
              "Sanur",
            ],
          },
          { label: "Batam" },
        ],
      },
    ],
  },
  { label: "Promo" },
  { label: "Blog" },
  {
    label: "Tentang Kami",
    groups: [{ items: [{ label: "Profil Kami" }, { label: "FAQ" }, { label: "Kontak" }] }],
  },
];

export const footerNav = [
  {
    title: "Informasi & Bantuan",
    items: [
      "Tentang Kami",
      "Cara Pemesanan",
      "FAQ (Tanya Jawab)",
      "Hubungi Kami",
      "Lowongan Terapis",
    ],
  },
  {
    title: "Layanan Populer",
    items: [
      "Massage Panggilan 24 Jam",
      "Pijat Panggilan Terapis Wanita",
      "Massage Panggilan Hotel Jakarta",
      "Massage Panggilan Apartemen Jakarta",
      "Massage Terdekat",
    ],
  },
  { title: "Legal", items: ["Privacy Policy", "Terms of Service"] },
] as const;

export const heroPoints = [
  "Buka 24 jam, terapis tiba dalam ±30–60 menit",
  "Terapis wanita & pria datang ke rumah, hotel, apartemen, atau kantor",
  "Tanpa DP — bayar setelah sesi selesai",
] as const;

export const highlights = [
  {
    title: "Siap 24 Jam",
    text: "Pagi, malam, hingga dini hari. Kapan pun tubuh butuh istirahat, terapis kami siap berangkat.",
  },
  {
    title: "Datang ke Lokasi Anda",
    text: "Terapis membawa alas, handuk, dan minyak sendiri. Anda cukup menyiapkan ruang sekitar 2 × 2 meter.",
  },
  {
    title: "Harga Jujur",
    text: "Harga paket sama sepanjang hari, tanpa DP dan tanpa biaya tersembunyi.",
  },
] as const;

export const steps = [
  {
    title: "Chat WhatsApp atau Telepon",
    text: "Hubungi admin kami untuk respon yang cepat, tanpa aplikasi.",
  },
  {
    title: "Pilih Layanan, Durasi & Lokasi",
    text: "Tentukan jenis pijat, lama sesi, dan alamat lengkap rumah atau hotel Anda.",
  },
  {
    title: "Terapis Tiba ±30–60 Menit",
    text: "Terapis terdekat segera berangkat dengan perlengkapan lengkap.",
  },
  {
    title: "Bayar Setelah Sesi",
    text: "Tanpa DP. Pembayaran dilakukan setelah layanan selesai.",
  },
] as const;

export const popular = ["Deep Tissue Massage", "Balinese Massage", "Pijat Aromaterapi"] as const;

export const therapists = [
  {
    title: "Terapis Wanita",
    text: "Sentuhan lembut hingga tekanan sedang, cocok untuk relaksasi, aromaterapi, lulur, dan pijat ibu hamil.",
    tags: ["Aromaterapi", "Lulur", "Prenatal"],
  },
  {
    title: "Terapis Pria",
    text: "Tekanan lebih kuat untuk pegal berat, otot kaku, dan pemulihan setelah olahraga.",
    tags: ["Deep Tissue", "Sport", "Tradisional"],
  },
] as const;

export const services = [
  {
    title: "Pijat Tradisional",
    text: "Pijat dan urut seluruh badan untuk meredakan pegal dan melancarkan peredaran darah.",
    from: "Mulai Rp 300.000",
  },
  {
    title: "Spa Panggilan",
    text: "Perawatan spa di rumah, lengkap dengan lulur dan body scrub.",
    from: "Mulai Rp 400.000",
  },
  {
    title: "Foot Reflexology",
    text: "Pijat refleksi kaki untuk melepas lelah dan melancarkan sirkulasi.",
    from: "Rp 200.000",
  },
  {
    title: "Deep Tissue Massage",
    text: "Teknik pijat intensif untuk membebaskan otot tegang dan nyeri menahun.",
    from: "Mulai Rp 400.000",
  },
  {
    title: "Hot Stone Massage",
    text: "Relaksasi mendalam dengan batu hangat untuk otot yang lelah.",
    from: "Mulai Rp 500.000",
  },
  {
    title: "Aromaterapi",
    text: "Pijat lembut dipadukan dengan essential oil untuk menenangkan pikiran.",
    from: "Mulai Rp 450.000",
  },
  {
    title: "Prenatal Massage",
    text: "Perawatan yang aman dan nyaman khusus untuk ibu hamil.",
    from: "Mulai Rp 400.000",
  },
  {
    title: "Couple Massage",
    text: "Sesi relaksasi berdua bersama pasangan, dengan dua terapis sekaligus.",
    from: "Mulai Rp 600.000",
  },
] as const;

export type Package = {
  name: string;
  duration: string;
  price: string;
  features: readonly string[];
  label?: string;
  featured?: boolean;
};

export const transportNote =
  "Transport terapis gratis pukul 07.00–19.00 di area Jakarta (+Rp 50.000 pukul 19.00–07.00). Area Tangerang menyesuaikan jarak.";

export const packages: readonly Package[] = [
  {
    name: "Foot Reflexology",
    duration: "60 menit",
    price: "Rp 200.000",
    label: "Paket Hemat",
    features: ["Fokus pijat refleksi kaki", "Melancarkan sirkulasi darah", "Terapis profesional"],
  },
  {
    name: "Paket 60 Menit",
    duration: "1 jam",
    price: "Rp 300.000",
    features: ["Pijat seluruh tubuh", "Pilihan minyak aromaterapi", "Terapis profesional"],
  },
  {
    name: "Paket 90 Menit",
    duration: "1,5 jam",
    price: "Rp 400.000",
    label: "Paling Laris",
    features: [
      "Pijat seluruh tubuh intensif",
      "Termasuk pijat refleksi (tanpa refleksi: Rp 350.000)",
      "Pilihan minyak aromaterapi",
    ],
    featured: true,
  },
  {
    name: "Paket 120 Menit",
    duration: "2 jam",
    price: "Rp 450.000",
    features: [
      "Pijat seluruh tubuh mendalam",
      "Totok wajah atau refleksi (pilih salah satu)",
      "Pilihan minyak aromaterapi",
    ],
  },
  {
    name: "Couple Massage",
    duration: "60 menit · 2 orang",
    price: "Rp 600.000",
    features: [
      "2 terapis profesional sekaligus",
      "Layanan bersama pasangan",
      "90 menit Rp 700.000 · 120 menit Rp 800.000",
    ],
  },
];

export const priceList = [
  { name: "Foot Reflexology", m60: "Rp 200.000", m90: "—", m120: "—" },
  { name: "Pijat Tradisional Full Body", m60: "Rp 300.000", m90: "Rp 350.000", m120: "Rp 400.000" },
  {
    name: "Pijat Tradisional + Kerokan / Totok Wajah / Refleksi / Lulur",
    m60: "—",
    m90: "Rp 400.000",
    m120: "Rp 450.000",
  },
  {
    name: "Thai, Deep Tissue, Sport & Dry Massage",
    m60: "—",
    m90: "Rp 400.000",
    m120: "Rp 450.000",
  },
  { name: "Balinese, Swedish & Java Massage", m60: "—", m90: "Rp 350.000", m120: "Rp 450.000" },
  { name: "Aromatherapy Massage", m60: "—", m90: "Rp 450.000", m120: "Rp 550.000" },
  { name: "Hot Stone Massage", m60: "—", m90: "Rp 500.000", m120: "Rp 600.000" },
  { name: "Prenatal Massage", m60: "—", m90: "Rp 400.000", m120: "Rp 450.000" },
  { name: "Couple Massage (2 terapis)", m60: "Rp 600.000", m90: "Rp 700.000", m120: "Rp 800.000" },
] as const;

export const trust = [
  { title: "Terapis Ramah & Profesional", text: "Identitas setiap terapis terdata." },
  {
    title: "Aman untuk Wanita & Keluarga",
    text: "Privasi terjaga, terapis sopan dan profesional.",
  },
  { title: "Tanpa Biaya Tersembunyi", text: "Harga dikonfirmasi admin sebelum terapis berangkat." },
] as const;

export const faqs = [
  {
    q: "Apa itu massage home service?",
    a: "Massage home service atau massage panggilan berarti terapis datang ke tempat Anda — rumah, apartemen, hotel, maupun kantor — sehingga Anda tidak perlu pergi ke spa. Terapis biasanya tiba 30–60 menit setelah pesanan dikonfirmasi.",
  },
  {
    q: "Apa bedanya dengan datang ke tempat spa?",
    a: "Anda tidak perlu keluar rumah atau terjebak macet setelah dipijat, dan privasi lebih terjaga. Terapis membawa alas, handuk, dan minyak sendiri, jadi Anda cukup menyiapkan ruang kosong kira-kira 2 × 2 meter.",
  },
  {
    q: "Apakah harga malam hari berbeda?",
    a: "Harga paket sama 24 jam. Transport gratis untuk kedatangan pukul 07.00–19.00; untuk pukul 19.00–07.00 ada tambahan Rp 50.000.",
  },
  {
    q: "Apakah bisa memilih terapis wanita atau pria?",
    a: "Bisa. Sampaikan preferensi Anda saat memesan dan admin akan menyesuaikan dengan terapis yang tersedia.",
  },
  {
    q: "Bagaimana cara pembayarannya?",
    a: "Tanpa DP. Pembayaran dilakukan setelah layanan selesai, tunai atau transfer.",
  },
] as const;

export const areas = [
  {
    region: "Jakarta Pusat",
    places: [
      "Thamrin",
      "Menteng",
      "Sudirman",
      "Cikini",
      "Kemayoran",
      "Senen",
      "Gambir",
      "Tanah Abang",
    ],
  },
  {
    region: "Jakarta Selatan",
    places: [
      "Kemang",
      "SCBD",
      "Senayan",
      "Senopati",
      "Kuningan",
      "Tebet",
      "Kebayoran",
      "Pondok Indah",
      "Blok M",
      "Cilandak",
      "Pancoran",
    ],
  },
  {
    region: "Jakarta Barat",
    places: [
      "Kebon Jeruk",
      "Grogol Petamburan",
      "Puri Indah",
      "Cengkareng",
      "Palmerah",
      "Kalideres",
    ],
  },
  {
    region: "Jakarta Utara",
    places: ["Kelapa Gading", "PIK", "Pluit", "Sunter", "Penjaringan"],
  },
  {
    region: "Jakarta Timur",
    places: ["Cawang", "Rawamangun", "Pulo Gadung", "Duren Sawit", "Jatinegara"],
  },
  {
    region: "Tangerang",
    places: [
      "Kota Tangerang",
      "Tangerang Selatan",
      "BSD City",
      "Serpong",
      "Gading Serpong",
      "Alam Sutera",
      "Bintaro",
      "Karawaci",
      "Balaraja",
    ],
  },
] as const;

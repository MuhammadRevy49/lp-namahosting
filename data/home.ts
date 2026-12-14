export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  priceLabel: string;
  price: string;
  priceSuffix?: string;
  ctaLabel: string;
  href: string;
  icon: "server" | "globe" | "layers" | "users" | "mail" | "shield";
}

export interface AdvantageItem {
  title: string;
  description: string;
}

export interface PromoItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  variant: "red" | "navy";
}

export interface PartnerItem {
  name: string;
  logo: string;
}

export const HERO_DATA = {
  badge: "Domain & hosting dari Bandung",
  headline: "Website Anda online, cepat dan tanpa drama.",
  subheadlinePrefix:
    "Untuk kelancaran dan kemudahan hosting web Anda di data center sendiri dengan uptime di atas 99,99% dan dukungan teknis 24×7. Mulai dari ",
  subheadlineHighlight: "Rp100rb/tahun",
  domainPlaceholder: "Cari nama domain, contoh: tokobaju",
  domainExtensions: [".id", ".co.id", ".my.id", ".ai.id", ".com"],
  extraExtensionBadge: "+20 ekstensi",
  stats: {
    primary: {
      value: "99,99%",
      label: "Uptime jaringan dan server",
    },
    secondary: [
      { value: "1 Gbps", label: "Link IIX & 200 Mbps Int'l" },
      { value: "24×7", label: "Technical support" },
    ],
  },
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "web-hosting",
    title: "Web Hosting",
    description:
      "cPanel atau DirectAdmin, dengan backup mingguan dan perlindungan Imunify360.",
    priceLabel: "mulai dari",
    price: "Rp100rb",
    priceSuffix: "/tahun",
    ctaLabel: "Lihat paket",
    href: "https://namahosting.id/hosting-directadmin.php",
    icon: "server",
  },
  {
    id: "domain-name",
    title: "Domain Name",
    description:
      ".id, .co.id, .my.id, .ai.id, .com dan puluhan ekstensi lainnya. Domain reguler maupun premium.",
    priceLabel: "mulai dari",
    price: "Rp15rb",
    priceSuffix: "/tahun",
    ctaLabel: "Cek domain",
    href: "#cek-domain",
    icon: "globe",
  },
  {
    id: "vps",
    title: "VPS",
    description:
      "Server virtual dengan resource khusus untuk aplikasi dan situs yang terus tumbuh.",
    priceLabel: "mulai dari",
    price: "Hubungi Kami",
    ctaLabel: "Lihat paket",
    href: "/layanan/vps",
    icon: "layers",
  },
  {
    id: "reseller-hosting",
    title: "Reseller Hosting",
    description:
      "Jual kembali hosting dengan merek Anda sendiri, tersedia di cPanel dan DirectAdmin.",
    priceLabel: "mulai dari",
    price: "Rp150rb",
    priceSuffix: "/bulan",
    ctaLabel: "Lihat paket",
    href: "/layanan/reseller",
    icon: "users",
  },
  {
    id: "email-hosting",
    title: "Email Hosting",
    description:
      "Email profesional dengan nama domain bisnis Anda, andal untuk tim kecil sampai besar.",
    priceLabel: "mulai dari",
    price: "Hubungi Kami",
    ctaLabel: "Lihat paket",
    href: "/layanan/email-hosting",
    icon: "mail",
  },
  {
    id: "colocation",
    title: "Colocation",
    description:
      "Titipkan server Anda di data center sendiri dengan backup UPS dan genset.",
    priceLabel: "mulai dari",
    price: "Custom Rack",
    ctaLabel: "Hubungi kami",
    href: "/layanan/colocation",
    icon: "shield",
  },
];

export const WHY_US_DATA = {
  eyebrow: "KENAPA NAMAHOSTING",
  title: "Infrastruktur sendiri, bukan sekadar menyewa",
  description:
    "Tempatkan website Anda di Namahosting.id. Server Anda berjalan di data center milik kami, dikelola tim yang sama yang membalas pertanyaan Anda lewat WhatsApp.",
  items: [
    {
      title: "Data center sendiri",
      description: "Dilengkapi backup UPS dan genset untuk keandalan penuh.",
    },
    {
      title: "Uptime di atas 99,99%",
      description: "Jaringan dan server yang stabil setiap saat.",
    },
    {
      title: "Bandwidth besar",
      description: "Link IIX maksimal 1 Gbps dan internasional 200 Mbps.",
    },
    {
      title: "Support 24×7",
      description: "Dukungan teknis 24×7 dan Customer Service via WhatsApp.",
    },
    {
      title: "Backup data mingguan",
      description: "Data website Anda tersimpan dan dicadangkan dengan aman.",
    },
    {
      title: "Server berbasis Unix",
      description: "Sistem operasi Unix tangguh dengan cPanel atau DirectAdmin.",
    },
  ] satisfies AdvantageItem[],
};

export const PROMO_DATA: PromoItem[] = [
  {
    id: "umkm-naik-kelas",
    badge: "Promo",
    title: "UMKM Naik Kelas!",
    description:
      "Paket spesial hosting & domain untuk membawa usaha UMKM Anda go online dengan cepat dan hemat.",
    ctaLabel: "Lihat promo",
    href: "/promo/umkm-naik-kelas",
    variant: "red",
  },
  {
    id: "launching-ai-id",
    badge: "Baru",
    title: "Launching domain .AI.ID",
    description:
      "Amankan nama domain .ai.id untuk startup, produk teknologi, dan proyek AI Anda sekarang.",
    ctaLabel: "Daftar sekarang",
    href: "/promo/launching-ai-id",
    variant: "navy",
  },
];

export const CTA_DATA = {
  title: "Bingung memilih paket? Tanya tim kami.",
  description:
    "Konsultasi gratis lewat WhatsApp, dibalas langsung oleh tim teknis dan admin kami.",
  ctaLabel: "Chat via WhatsApp",
};

export const PARTNERS_DATA: PartnerItem[] = [
  { name: "PANDI", logo: "/images/mitra/pandi-logo.png" },
  { name: "cPanel", logo: "/images/mitra/cpanel-logo.png" },
  { name: "DirectAdmin", logo: "/images/mitra/DirectAdmin-logo.png" },
  { name: "Imunify360", logo: "/images/mitra/imunify360-logo.png" },
  { name: "Comodo SSL", logo: "/images/mitra/ComodoSSL-logo.png" },
  { name: "RapidSSL", logo: "/images/mitra/RapidSSL-logo.png" },
  { name: "Webuzo", logo: "/images/mitra/webuzo-logo.png" },
  { name: "Melsa", logo: "/images/mitra/melsa-logo.png" },
];

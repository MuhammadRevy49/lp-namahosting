export interface ServiceSubLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  priceLabel: string;
  price: string;
  priceSuffix?: string;
  ctaLabel: string;
  href: string;
  subLinks?: ServiceSubLink[];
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

export interface HeroSlide {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** TODO: isi URL tujuan slide jika sudah tersedia */
  href?: string;
}

export const HERO_DATA = {
  srHeadline: "Namahosting.id — Domain dan Hosting untuk UMKM",
  badge: "Domain & hosting dari Bandung",
  headline: "Website Anda online, cepat dan tanpa drama.",
  subheadlinePrefix:
    "Untuk kelancaran dan kemudahan hosting web Anda di data center sendiri dengan uptime di atas 99,99% dan dukungan teknis 24×7. Mulai dari ",
  subheadlineHighlight: "Rp100rb/tahun",
  domainPlaceholder: "Cari nama domain, contoh: tokobaju",
  domainExtensions: [".id", ".co.id", ".my.id", ".ai.id", ".com"],
  allExtensions: [
    ".id",
    ".co.id",
    ".my.id",
    ".ai.id",
    ".com",
    ".net",
    ".org",
    ".web.id",
    ".or.id",
    ".sch.id",
    ".ac.id",
    ".biz.id",
    ".ponpes.id",
    ".info",
    ".xyz",
  ],
  extraExtensionBadge: "+20 ekstensi",
  slides: [
    {
      src: "/images/hero/hero-slide-1-umkm-naik-kelas.png",
      alt: "Saatnya UMKM Naik Kelas. Beli domain ekstensi apapun GRATIS hosting!",
      width: 1920,
      height: 615,
      href: "", // TODO: tentukan URL tujuan slide 1
    },
    {
      src: "/images/hero/hero-slide-2-update-harga-domain-id.png",
      alt: "Update harga khusus domain .ID per 1 Desember 2026",
      width: 1920,
      height: 615,
      href: "", // TODO: tentukan URL tujuan slide 2
    },
    {
      src: "/images/hero/hero-slide-3-promo-launching-ai-id.png",
      alt: "Promo launching domain AI.ID, Rp79.000 dari harga normal Rp100.000 (syarat dan ketentuan berlaku)",
      width: 1920,
      height: 615,
      href: "", // TODO: tentukan URL tujuan slide 3
    },
  ] satisfies HeroSlide[],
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
    href: "/layanan/hosting/cpanel",
    subLinks: [
      { label: "Paket cPanel", href: "/layanan/hosting/cpanel" },
      { label: "Paket DirectAdmin", href: "/layanan/hosting/directadmin" },
    ],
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
    subLinks: [
      { label: "Domain Reguler", href: "/layanan/domain/reguler" },
      { label: "Domain Premium", href: "/layanan/domain/premium" },
    ],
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
    href: "/layanan/reseller/cpanel",
    subLinks: [
      { label: "Reseller cPanel", href: "/layanan/reseller/cpanel" },
      { label: "Reseller DirectAdmin", href: "/layanan/reseller/directadmin" },
    ],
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
  eyebrow: "TENTANG KAMI",
  title: "Kenapa memilih Namahosting.id?",
  description:
    "Dengan pengalaman lebih dari 30 tahun di industri internet sejak 1995, Namahosting.id menghadirkan layanan yang terus berevolusi untuk memastikan website dan aplikasi bisnis Anda berjalan optimal tanpa hambatan.",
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

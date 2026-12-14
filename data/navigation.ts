export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavDropdownItem {
  label: string;
  href: string;
  description?: string;
  children?: NavSubItem[];
}

export interface NavItem {
  label: string;
  href: string;
  items?: NavDropdownItem[];
}

export const NAVBAR_ITEMS: NavItem[] = [
  {
    label: "Beranda",
    href: "/",
  },
  {
    label: "Layanan",
    href: "#layanan",
    items: [
      {
        label: "Domain Name",
        href: "/layanan/domain",
        description: "Registrasi domain reguler & premium",
        children: [
          { label: "Domain Reguler", href: "/layanan/domain/reguler" },
          { label: "Domain Premium", href: "/layanan/domain/premium" },
        ],
      },
      {
        label: "Web Hosting",
        href: "/layanan/hosting",
        description: "Hosting cepat dengan cPanel atau DirectAdmin",
        children: [
          { label: "cPanel", href: "/layanan/hosting/cpanel" },
          { label: "DirectAdmin", href: "/layanan/hosting/directadmin" },
        ],
      },
      {
        label: "Reseller",
        href: "/layanan/reseller",
        description: "Jual kembali hosting dengan merek sendiri",
        children: [
          { label: "cPanel", href: "/layanan/reseller/cpanel" },
          { label: "DirectAdmin", href: "/layanan/reseller/directadmin" },
        ],
      },
      {
        label: "VPS",
        href: "/layanan/vps",
        description: "Virtual Private Server dengan resource khusus",
      },
      {
        label: "Colocation",
        href: "/layanan/colocation",
        description: "Titip server di data center milik sendiri",
      },
      {
        label: "Email Hosting",
        href: "/layanan/email-hosting",
        description: "Email bisnis profesional dengan domain Anda",
      },
      {
        label: "Web Development",
        href: "/layanan/web-development",
        description: "Jasa pembuatan website profesional",
      },
    ],
  },
  {
    label: "Promo",
    href: "#promo",
    items: [
      {
        label: "Promo Launching .AI.ID",
        href: "/promo/launching-ai-id",
        description: "Amankan domain .ai.id untuk proyek AI Anda",
      },
      {
        label: "Promo UMKM Naik Kelas!",
        href: "/promo/umkm-naik-kelas",
        description: "Paket spesial untuk membawa UMKM go online",
      },
    ],
  },
  {
    label: "Control Panel",
    href: "/control-panel",
    items: [
      {
        label: "cPanel",
        href: "https://namahosting.id/hosting-cpanel.php",
        description: "Kelola hosting dengan panel cPanel",
      },
      {
        label: "DirectAdmin",
        href: "https://namahosting.id/hosting-directadmin.php",
        description: "Kelola hosting dengan panel DirectAdmin",
      },
    ],
  },
  {
    label: "Aturan",
    href: "/aturan",
    items: [
      {
        label: "Syarat dan Ketentuan",
        href: "/aturan/syarat-dan-ketentuan",
      },
      {
        label: "Regulasi",
        href: "/aturan/regulasi",
      },
    ],
  },
  {
    label: "Bantuan",
    href: "/bantuan",
    items: [
      {
        label: "Registrasi dan Pembayaran",
        href: "/bantuan/registrasi-dan-pembayaran",
      },
      {
        label: "Tutorial",
        href: "/bantuan/tutorial",
      },
    ],
  },
  {
    label: "Ihwal",
    href: "/ihwal",
  },
  {
    label: "Kontak",
    href: "/kontak",
  },
];

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Layanan",
    links: [
      { label: "Domain Name", href: "/layanan/domain" },
      { label: "Web Hosting", href: "/layanan/hosting" },
      { label: "Reseller Hosting", href: "/layanan/reseller" },
      { label: "VPS", href: "/layanan/vps" },
      { label: "Colocation", href: "/layanan/colocation" },
      { label: "Email Hosting", href: "/layanan/email-hosting" },
      { label: "Web Development", href: "/layanan/web-development" },
    ],
  },
  {
    title: "Promo & Panel",
    links: [
      { label: "Promo Launching .AI.ID", href: "/promo/launching-ai-id" },
      { label: "Promo UMKM Naik Kelas!", href: "/promo/umkm-naik-kelas" },
      { label: "Control Panel cPanel", href: "https://namahosting.id/hosting-cpanel.php" },
      { label: "Control Panel DirectAdmin", href: "https://namahosting.id/hosting-directadmin.php" },
    ],
  },
  {
    title: "Bantuan & Aturan",
    links: [
      { label: "Registrasi dan Pembayaran", href: "/bantuan/registrasi-dan-pembayaran" },
      { label: "Tutorial", href: "/bantuan/tutorial" },
      { label: "Syarat dan Ketentuan", href: "/aturan/syarat-dan-ketentuan" },
      { label: "Regulasi", href: "/aturan/regulasi" },
      { label: "Ihwal", href: "/ihwal" },
      { label: "Kontak", href: "/kontak" },
    ],
  },
];

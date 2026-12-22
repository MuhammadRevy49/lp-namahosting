export type TutorialCategory = "Email" | "cPanel & Domain" | "Website & SSL";

export interface TutorialItem {
  id: string;
  title: string;
  category: TutorialCategory;
  summary: string;
  pageCount: number;
  pdfUrl: string;
}

export const TUTORIAL_CATEGORIES: Array<"Semua" | TutorialCategory> = [
  "Semua",
  "Email",
  "cPanel & Domain",
  "Website & SSL",
];

export const TUTORIAL_ITEMS: TutorialItem[] = [
  {
    id: "tutorial-create-account-email",
    title: "Tutorial Create Account Email",
    category: "Email",
    summary:
      "Panduan membuat akun email baru melalui menu Email Account di cPanel, termasuk pengaturan username, password, dan kapasitas storage.",
    pageCount: 3,
    pdfUrl: "/documents/tutorial/tutorial_create_account_email.pdf",
  },
  {
    id: "tutorial-create-email-forwarding",
    title: "Tutorial Create Email Forwarding",
    category: "Email",
    summary:
      "Langkah-langkah meneruskan pesan masuk dari satu alamat email ke alamat email tujuan lain melalui menu Forwarders di cPanel.",
    pageCount: 2,
    pdfUrl: "/documents/tutorial/tutorial_create_email_forwarding.pdf",
  },
  {
    id: "tutorial-create-subdomain-park-domain-addon-domain",
    title: "Tutorial create subdomain, park domain and addon domain",
    category: "cPanel & Domain",
    summary:
      "Penjelasan perbedaan serta cara membuat Subdomain, Addon Domain, dan Parked Domain pada menu Domains di cPanel.",
    pageCount: 6,
    pdfUrl:
      "/documents/tutorial/tutorial_create_subdomain_parkdomain_dan_addon_domain.pdf",
  },
  {
    id: "tutorial-install-wordpress-di-cpanel",
    title: "Tutorial Install Wordpress di Cpanel",
    category: "Website & SSL",
    summary:
      "Panduan instalasi WordPress secara otomatis menggunakan Softaculous / WordPress Manager di dashboard cPanel.",
    pageCount: 5,
    pdfUrl: "/documents/tutorial/tutorial_install_wordpress_di_cpanel.pdf",
  },
  {
    id: "tutorial-setting-autossl",
    title: "Tutorial Setting AutoSSL",
    category: "Website & SSL",
    summary:
      "Cara mengaktifkan dan menjalankan AutoSSL melalui menu SSL/TLS Status di cPanel agar website menggunakan koneksi HTTPS yang aman.",
    pageCount: 4,
    pdfUrl: "/documents/tutorial/tutorial_setting_autossl.pdf",
  },
  {
    id: "tutorial-setting-email-client",
    title: "Tutorial Setting Email Client",
    category: "Email",
    summary:
      "Panduan konfigurasi akun email hosting pada aplikasi email client seperti Microsoft Outlook secara manual.",
    pageCount: 7,
    pdfUrl: "/documents/tutorial/tutorial_setting_email_client.pdf",
  },
  {
    id: "tutorial-tambah-filter-email-user",
    title: "Tutorial Tambah Filter Email User",
    category: "Email",
    summary:
      "Cara membuat aturan penyaringan email (Email Filters) berdasarkan pengirim atau subjek melalui panel Webmail.",
    pageCount: 3,
    pdfUrl: "/documents/tutorial/tutorial_tambah_filter_email_user.pdf",
  },
  {
    id: "tutorial-ubah-password-email-admin-cpanel",
    title: "Tutorial Ubah Password Email Admin Cpanel",
    category: "Email",
    summary:
      "Panduan mengganti password akun email yang sudah terdaftar melalui menu Email Accounts di cPanel (sisi admin).",
    pageCount: 3,
    pdfUrl:
      "/documents/tutorial/tutorial_ubah_password_email_admin_cpanel.pdf",
  },
  {
    id: "tutorial-ubah-password-email-user",
    title: "Tutorial Ubah Password Email User",
    category: "Email",
    summary:
      "Langkah-langkah mereset atau mengubah password akun email secara mandiri oleh pengguna melalui menu Password & Security di Webmail.",
    pageCount: 2,
    pdfUrl: "/documents/tutorial/tutorial_ubah_password_email_user.pdf",
  },
  {
    id: "upload-laravel-ke-cpanel-namahosting",
    title: "Upload Laravel ke Cpanel Namahosting",
    category: "Website & SSL",
    summary:
      "Panduan mengunggah project Laravel 8 atau lebih tinggi ke hosting NamaHosting via FTP (WinSCP) beserta konfigurasi file .htaccess.",
    pageCount: 6,
    pdfUrl: "/documents/tutorial/upload_laravel_ke_cpanel_namahosting.pdf",
  },
];

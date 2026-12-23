export interface DomainDocumentGroup {
  heading?: string;
  items: string[];
}

export interface DomainFeeInfo {
  registrasi: string;
  tahunan: string;
  transfer: string;
  restore: string;
}

export interface DomainDetailInfo {
  title: string;
  keterangan: string[];
  dokumen: DomainDocumentGroup[];
  biaya?: DomainFeeInfo;
}

export interface DomainPriceCard {
  extension: string;
  badge?: string;
  pricePrefix?: string;
  price: string;
  period: string;
  example: string;
  detail: DomainDetailInfo;
}

export interface PremiumDomainItem {
  domain: string;
}

export interface DomainTwoCharRow {
  sld: string;
  price: string;
  note: string;
}

export interface HostingPlan {
  id: string;
  name: string;
  monthlyPrice: string;
  annualPrice: string;
  highlights: string[];
  freeDomain: boolean;
  details: string[];
  featured?: boolean;
}

export interface AdvantageCard {
  title: string;
  description: string;
}

export interface ResellerPlan {
  id: string;
  name: string;
  monthlyPrice: string;
  annualPrice: string;
  specs: string[];
  featured?: boolean;
}

export interface EmailPlan {
  id: string;
  name: string;
  monthlyPrice: string;
  specs: string[];
  featured?: boolean;
}

export interface ColocationRow {
  dimension: string;
  powerCapacity: string;
  powerSocket: string;
  monthlyNote: string;
}

export const DOMAIN_REGULER_DATA = {
  title: "Domain Reguler",
  description:
    "Nama domain adalah alamat internet pribadi yang dapat digunakan dalam e-mail, web hosting, dan lain-lain. Misalnya, www.tokomu.id. Untuk menggunakan nama domain, Anda harus memilih nama domain terlebih dahulu, selanjutnya daftarkan nama domain di layanan Namahosting.",
  checkerHeading: "Cek ketersediaan nama domain favorit Anda, di sini!",
  defaultExtensions: [
    ".ai.id",
    ".id",
    ".co.id",
    ".biz.id",
    ".my.id",
    ".web.id",
    ".sch.id",
    ".ac.id",
    ".or.id",
    ".com",
    ".net",
    ".org",
  ],
  cards: [
    {
      extension: ".ai.id",
      badge: "PROMO",
      price: "Rp 87.690",
      period: "tahun pertama",
      example: "Contoh abcdefg.ai.id",
      detail: {
        title: "Domain .ai.id",
        keterangan: [
          "Diperuntukkan bagi Start Up, Developer, Saas, AI Creator.",
          "Harga belum termasuk PPN",
        ],
        dokumen: [{ items: ["Tidak Ada"] }],
        biaya: {
          registrasi: "Rp 111,000",
          tahunan: "Rp 111,000",
          transfer: "Rp 111,000",
          restore: "Rp 444,000",
        },
      },
    },
    {
      extension: ".biz.id",
      badge: "Bisnis",
      price: "Rp 65.000",
      period: "per tahun",
      example: "Contoh abcdefg.biz.id",
      detail: {
        title: "Domain .biz.id",
        keterangan: [
          "Diperuntukkan bagi Orang, perseorangan, baik warga negara Indonesia, warga negara asing, maupun badan hukum. Apabila Pendaftar adalah Instansi Penyelenggara Negara, maka pendaftaran Nama Domain mengikuti Ketetapan Menteri yang membidangi Komunikasi dan Informatika.",
          "Harga belum termasuk PPN",
        ],
        dokumen: [{ items: ["Tidak Ada"] }],
        biaya: {
          registrasi: "Rp 65,000",
          tahunan: "Rp 65,000",
          transfer: "Rp 65,000",
          restore: "Rp 260,000",
        },
      },
    },
    {
      extension: ".co.id",
      badge: "Bisnis",
      price: "Rp 270.000",
      period: "per tahun",
      example: "Contoh abcdefg.co.id",
      detail: {
        title: "Domain .co.id",
        keterangan: [
          "DNS untuk perusahaan (dengan status hukum yang jelas).",
          "Harga belum termasuk PPN",
        ],
        dokumen: [
          {
            items: [
              "NIB",
              "KTP-el/Paspor/e.ID/Identitas lain yang sah",
              "Sertifikat merek/Surat Kuasa dari pemegang merek (bila pendaftaran domain name terkait merek tertentu)",
            ],
          },
        ],
        biaya: {
          registrasi: "Rp 270,000",
          tahunan: "Rp 270,000",
          transfer: "Rp 270,000",
          restore: "Rp 1,080,000",
        },
      },
    },
    {
      extension: ".id",
      badge: "Populer",
      price: "Rp 220.000",
      period: "per tahun",
      example: "Contoh abcdefg.id",
      detail: {
        title: "Domain .id",
        keterangan: [
          "Diperuntukkan bagi Orang, perseorangan, baik warga negara Indonesia, warga negara asing, maupun badan hukum. Apabila Pendaftar adalah Instansi Penyelenggara Negara, maka pendaftaran Nama Domain mengikuti Ketetapan Menteri yang membidangi Komunikasi dan Informatika.",
          "Harga belum termasuk PPN",
        ],
        dokumen: [{ items: ["Tidak Ada"] }],
        biaya: {
          registrasi: "Rp 220,000",
          tahunan: "Rp 220,000",
          transfer: "Rp 220,000",
          restore: "Rp 880,000",
        },
      },
    },
    {
      extension: ".sch.id",
      badge: "Sekolah",
      price: "Rp 50.000",
      period: "per tahun",
      example: "Contoh abcdefg.sch.id",
      detail: {
        title: "Domain .sch.id",
        keterangan: ["DNS untuk sekolah.", "Harga belum termasuk PPN"],
        dokumen: [
          {
            heading: "Untuk sekolah resmi (negeri atau swasta)",
            items: [
              "KTP/Paspor",
              "Surat Keterangan Kepala Sekolah atau Kepala Lembaga.",
            ],
          },
          {
            heading: "Untuk Pendidikan non-formal yang diakui oleh SKPD",
            items: [
              "KTP/Paspor",
              "SK Pendirian Lembaga dari Kementerian atau SKPD terkait.",
            ],
          },
        ],
        biaya: {
          registrasi: "Rp 50,000",
          tahunan: "Rp 50,000",
          transfer: "Rp 50,000",
          restore: "Rp 200,000",
        },
      },
    },
    {
      extension: ".ac.id",
      badge: "Sekolah",
      price: "Rp 50.000",
      period: "per tahun",
      example: "Contoh abcdefg.ac.id",
      detail: {
        title: "Domain .ac.id",
        keterangan: [
          "Untuk akademik, universitas, perguruan tinggi, dan sejenisnya.",
          "Harga belum termasuk PPN",
        ],
        dokumen: [
          {
            items: [
              "KTP/Paspor",
              "SK Pendirian Lembaga dari Kementerian/Lembaga yang berwenang sesuai Peraturan Perundangan",
              "Surat Keterangan Rektor atau Pimpinan Lembaga",
            ],
          },
        ],
        biaya: {
          registrasi: "Rp 50,000",
          tahunan: "Rp 50,000",
          transfer: "Rp 50,000",
          restore: "Rp 200,000",
        },
      },
    },
    {
      extension: ".or.id",
      badge: "Organisasi",
      price: "Rp 50.000",
      period: "per tahun",
      example: "Contoh abcdefg.or.id",
      detail: {
        title: "Domain .or.id",
        keterangan: [
          "DNS organisasi atau institusi lainya.",
          "Harga belum termasuk PPN",
        ],
        dokumen: [
          {
            items: [
              "KTP/Paspor",
              "Akta Notaris atau Surat Keterangan dari organisasi yang bersangkutan",
            ],
          },
        ],
        biaya: {
          registrasi: "Rp 50,000",
          tahunan: "Rp 50,000",
          transfer: "Rp 50,000",
          restore: "Rp 2,000,000",
        },
      },
    },
    {
      extension: "Domain Internasional",
      pricePrefix: "Mulai dari",
      price: "Rp 200 rb an",
      period: "per tahun",
      example: "Contoh abcdefg.com",
      detail: {
        title: "Domain Internasional",
        keterangan: [
          "Domain: .com/ .net/ .org/ .info/ .biz/ .mobi/ .name/ .tel/ .us/.asia/ .com.co/ .in/ .it/ .ws/ .me/ .li/.co/.cc/ .tv",
          "Waktu pendaftaran ± 3 hari ( Bila tidak ada masalah administrasi )",
          "Untuk harga terkini bisa ditanyakan pada sales representatif kami",
        ],
        dokumen: [{ items: ["KTP/Paspor"] }],
      },
    },
    {
      extension: ".my.id",
      badge: "Personal",
      price: "Rp 35.000",
      period: "per tahun",
      example: "Contoh abcdefg.my.id",
      detail: {
        title: "Domain .my.id",
        keterangan: [
          "Diperuntukkan bagi Orang, perseorangan, baik warga negara Indonesia, warga negara asing, maupun badan hukum. Apabila Pendaftar adalah Instansi Penyelenggara Negara, maka pendaftaran Nama Domain mengikuti Ketetapan Menteri yang membidangi Komunikasi dan Informatika.",
          "Harga belum termasuk PPN",
        ],
        dokumen: [{ items: ["Tidak Ada"] }],
        biaya: {
          registrasi: "Rp 35,000",
          tahunan: "Rp 35,000",
          transfer: "Rp 35,000",
          restore: "Rp 140,000",
        },
      },
    },
    {
      extension: ".web.id",
      badge: "Personal",
      price: "Rp 50.000",
      period: "per tahun",
      example: "Contoh abcdefg.web.id",
      detail: {
        title: "Domain .web.id",
        keterangan: [
          "DNS untuk berbagai macam situs.",
          "Harga belum termasuk PPN",
        ],
        dokumen: [{ items: ["Tidak Ada"] }],
        biaya: {
          registrasi: "Rp 50,000",
          tahunan: "Rp 50,000",
          transfer: "Rp 50,000",
          restore: "Rp 200,000",
        },
      },
    },
  ] satisfies DomainPriceCard[],
};

export const DOMAIN_PREMIUM_DATA = {
  title: "Domain Premium",
  description:
    "Domain unik dan estetik bukan hanya memperkuat kredibilitas bisnis, tetapi juga membantu meningkatkan trafik. Salah satu elemen branding yang berpengaruh dalam membangun kepercayaan dan daya tarik di dunia digital.",
  advantages: [
    {
      title: "Traffic Meningkat",
      description:
        "Domain singkat, dan unik lebih mudah terdeteksi search engine.",
    },
    {
      title: "Mudah Diingat dan Dicari",
      description:
        "Tanpa buang waktu, konsumen lebih mudah mengingat dan mencari laman website.",
    },
    {
      title: "Branding Bisnis",
      description:
        "Tidak ada lagi kekhawatiran konsumen saat bertransaksi melalui website yang tepercaya.",
    },
  ] satisfies AdvantageCard[],
  featuredDomains: [
    { domain: "breast.id" },
    { domain: "heat.id" },
    { domain: "autoloan.id" },
    { domain: "badcredit.id" },
    { domain: "shoulder.id" },
  ] satisfies PremiumDomainItem[],
  ppnNote: "*Harga Sudah termasuk PPN",
  checkerHeading: "Cek ketersediaan nama domain premium favorit Anda, di sini!",
  checkerExtensions: [
    ".id",
    ".co.id",
    ".com",
    ".biz.id",
    ".my.id",
    ".web.id",
    ".or.id",
  ],
  limitedSection: {
    title: "Domain Terbatas",
    description:
      "Domain singkat yang mudah diingat. Jadikan brand-mu identitas online yang solid.",
    twoCharTitle: "Domain 2 Karakter",
    twoCharRows: [
      { sld: ".id", price: "Rp427.350.000", note: "1 tahun pertama" },
      { sld: ".co.id", price: "Rp14.430.000", note: "1 tahun pertama" },
      { sld: ".biz.id", price: "Rp14.430.000", note: "1 tahun pertama" },
      { sld: ".my.id", price: "Rp14.430.000", note: "1 tahun pertama" },
      { sld: ".or.id", price: "Rp14.430.000", note: "1 tahun pertama" },
      { sld: ".web.id", price: "Rp14.430.000", note: "1 tahun pertama" },
      { sld: ".sch.id", price: "Rp11.210.999.999", note: "1 tahun pertama" },
      { sld: ".ponpes.id", price: "Rp11.654.999.999", note: "1 tahun pertama" },
      { sld: ".ac.id", price: "Rp11.654.999.999", note: "1 tahun pertama" },
    ] satisfies DomainTwoCharRow[],
    shortCharCards: [
      {
        title: "Domain .id 3 Karakter",
        price: "Rp 13.000.000",
        period: "1 tahun pertama",
        example: "Contoh abc.id",
        infoTooltip: "Harga Belum Termasuk PPN",
      },
      {
        title: "Domain .id 4 Karakter",
        price: "Rp 1.800.000",
        period: "1 tahun pertama",
        example: "Contoh abcd.id",
        infoTooltip: "Harga Belum Termasuk PPN",
      },
    ],
  },
};

export const HOSTING_CPANEL_DATA = {
  title: "Hosting cPanel",
  description:
    "Web hosting menggunakan cPanel sebagai control panel untuk mengelola website dengan mudah dan efisien.",
  plans: [
    {
      id: "starter",
      name: "Starter",
      monthlyPrice: "Rp 14.583",
      annualPrice: "(Rp 175.000 / tahun)",
      highlights: ["Kapasitas HD 1GB", "RAM 512MB", "Processor 0.5 Core"],
      freeDomain: false,
      details: [
        "Setup Gratis",
        "Traffik Bulanan 20GB",
        "Akses cPanel",
        "FTP 1 Akun",
        "E-mail 5 Akun",
        "Mailing List E-mail",
        "Database 1",
        "Sub Domain 1",
        "Park Domain 1",
        "Shell Access",
        "Webmail",
        "CGI",
        "PHP 7 & 8",
        "E-mail Filtering",
        "E-mail Forwarding",
        "Auto Responder",
        "File Manager",
        "Web Statistik",
        "Virus Scanner (Imunify 360)",
        "Cron",
        "AutoSSL",
      ],
    },
    {
      id: "eco",
      name: "Eco",
      monthlyPrice: "Rp 27.500",
      annualPrice: "(Rp 330.000 / tahun)",
      highlights: ["Kapasitas HD 2GB", "RAM 1GB", "Processor 1 Core"],
      freeDomain: true,
      details: [
        "Setup Gratis",
        "Trafik Bulanan Unlimited",
        "Akses cPanel",
        "FTP 5 Akun",
        "E-mail 30 Akun",
        "Mailing List 1",
        "Database 5",
        "Sub Domain 5",
        "Park Domain 5",
        "Shell Access",
        "Webmail",
        "CGI",
        "PHP 7 & 8",
        "E-mail Filtering",
        "E-mail Forwarding",
        "Auto Responder",
        "File Manager",
        "Web Statistik",
        "Virus Scanner (Imunify 360)",
        "Cron",
        "AutoSSL",
      ],
    },
    {
      id: "biz",
      name: "Biz",
      monthlyPrice: "Rp 45.833",
      annualPrice: "(Rp 550.000 / tahun)",
      highlights: ["Kapasitas HD 4GB", "RAM 2GB", "Processor 2 Core"],
      freeDomain: true,
      featured: true,
      details: [
        "Setup Gratis",
        "Trafik Bulanan Unlimited",
        "Akses cPanel",
        "FTP 20 Akun",
        "E-mail 100 Akun",
        "Mailing List 5",
        "Database 20",
        "Sub Domain 20",
        "Park Domain 20",
        "Shell Access (by request)",
        "Webmail",
        "CGI",
        "PHP 7 & 8",
        "E-mail Filtering",
        "E-mail Forwarding",
        "Auto Responder",
        "File Manager",
        "Web Statistik",
        "Virus Scanner (Imunify 360)",
        "Cron",
        "AutoSSL",
      ],
    },
    {
      id: "pro",
      name: "Pro",
      monthlyPrice: "Rp 73.333",
      annualPrice: "(Rp 880.000 / tahun)",
      highlights: ["Kapasitas HD 10GB", "RAM 4GB", "Processor 4 Core"],
      freeDomain: true,
      details: [
        "Setup Gratis",
        "Traffik Bulanan Unlimited",
        "Akses cPanel",
        "FTP Unlimited",
        "E-mail Unlimited",
        "Mailing List Unlimited",
        "Database Unlimited",
        "Sub Domain Unlimited",
        "Park Domain Unlimited",
        "Shell Access (by request)",
        "Webmail",
        "CGI",
        "PHP 7 & 8",
        "E-mail Filtering",
        "E-mail Forwarding",
        "Auto Responder",
        "File Manager",
        "Web Statistik",
        "Virus Scanner (Imunify 360)",
        "Cron",
        "AutoSSL",
      ],
    },
  ] satisfies HostingPlan[],
  advantages: [
    {
      title: "Mudah",
      description:
        "Kelola domain, email, file, database tanpa perlu keahlian teknis yang tinggi.",
    },
    {
      title: "Keamanan Terjamin",
      description: "Data Anda terlindungi dengan anti virus.",
    },
    {
      title: "Dukungan 24/7",
      description: "Tim kami siap membantu Anda kapan saja.",
    },
    {
      title: "Kemudahan Instalasi",
      description:
        "Instalasi WordPress, Joomla dan Magento lebih cepat tanpa repot.",
    },
  ] satisfies AdvantageCard[],
};

export const HOSTING_DIRECTADMIN_DATA = {
  title: "Hosting DirectAdmin",
  description:
    "Web hosting menggunakan DirectAdmin sebagai control panel yang mudah digunakan tanpa perlu keahlian teknis.",
  plans: [
    {
      id: "super-lite",
      name: "Super Lite",
      monthlyPrice: "Rp 9.250",
      annualPrice: "(Rp 111.000 / tahun)",
      highlights: ["Kapasitas HD 500MB", "RAM 512MB", "Processor 0.5 Core"],
      freeDomain: false,
      featured: true,
      details: [
        "Traffik Bulanan 20GB",
        "Akses DirectAdmin",
        "FTP 1 Akun",
        "E-mail 5 Akun",
        "Database 1",
        "Sub Domain 1",
        "Park Domain 1",
        "E-mail Filtering",
        "Auto Responder",
        "File Manager",
      ],
    },
  ] satisfies HostingPlan[],
  advantages: [
    {
      title: "Biaya",
      description: "Biaya Langganan Terjangkau",
    },
    {
      title: "Dukungan Teknis",
      description: "Dukungan teknis 24 jam selama 7 hari",
    },
    {
      title: "Mudah",
      description: "Tampilan sederhana & mudah dipahami",
    },
    {
      title: "Komposisi Pas",
      description:
        "Cocok untuk pemula dengan kapasitas dan fasilitas yang pas",
    },
  ] satisfies AdvantageCard[],
};

export const RESELLER_CPANEL_DATA = {
  title: "Reseller Hosting cPanel",
  subtitle:
    "Memulai Bisnis Hosting Sendiri dengan Risiko Kecil, Potensi Profit Besar!",
  description:
    "Ingin punya bisnis digital yang stabil dan terus berkembang? Inilah kesempatan Anda untuk membangun brand hosting sendiri tanpa modal besar dan tanpa ribet urusan teknis.",
  plans: [
    {
      id: "beginner",
      name: "Beginner",
      monthlyPrice: "Rp 740.370",
      annualPrice: "(Rp 8.880.000 / tahun)",
      specs: [
        "Kapasitas HD 75GB",
        "Akun 25",
        "Unmetered Bandwidth",
        "Unlimited Database",
        "Unlimited Addon Domain",
        "Unlimited Sub Domain",
      ],
    },
    {
      id: "intermediate",
      name: "Intermediate",
      monthlyPrice: "Rp 1.387.500",
      annualPrice: "(Rp 16.650.000 / tahun)",
      specs: [
        "Kapasitas HD 150GB",
        "Akun 50",
        "Unmetered Bandwidth",
        "Unlimited Database",
        "Unlimited Addon Domain",
        "Unlimited Sub Domain",
      ],
    },
    {
      id: "advanced",
      name: "Advanced",
      monthlyPrice: "Rp 2.544.120",
      annualPrice: "(Rp 30.525.000 / tahun)",
      featured: true,
      specs: [
        "Kapasitas HD 300GB",
        "Akun 100",
        "Unmetered Bandwidth",
        "Unlimited Database",
        "Unlimited Addon Domain",
        "Unlimited Sub Domain",
      ],
    },
    {
      id: "master",
      name: "Master",
      monthlyPrice: "Rp 4.625.370",
      annualPrice: "(Rp 55.500.000 / tahun)",
      specs: [
        "Kapasitas HD 600GB",
        "Akun 200",
        "Unmetered Bandwidth",
        "Unlimited Database",
        "Unlimited Addon Domain",
        "Unlimited Sub Domain",
      ],
    },
  ] satisfies ResellerPlan[],
  advantages: [
    {
      title: "Modal Super Hemat",
      description:
        "Anda tidak perlu membeli server, perangkat mahal, bahkan sewa data center.",
    },
    {
      title: "Tidak Perlu Keahlian Teknis",
      description:
        "Maintenance server, update sistem, dan keamanan? Tidak perlu khawatir, semua kami kelola.",
    },
    {
      title: "White Label for Branding",
      description:
        "Jual layanan hosting dengan nama brand Anda sendiri. Cocok untuk agensi, freelancer, atau pengusaha digital yang ingin naik level.",
    },
    {
      title: "Mudah",
      description:
        "Kelola akun klien dengan cepat, stabil, dan efisien menggunakan cPanel versi terbaru.",
    },
    {
      title: "Dukungan Teknis",
      description:
        "Kami siap membantu, agar bisnis Anda tetap berjalan lancar setiap saat.",
    },
  ] satisfies AdvantageCard[],
};

export const RESELLER_DIRECTADMIN_DATA = {
  title: "Reseller Hosting DirectAdmin",
  subtitle:
    "Memulai Bisnis Hosting Sendiri dengan Risiko Kecil, Potensi Profit Besar!",
  description:
    "Ingin punya bisnis digital yang stabil dan terus berkembang? Inilah kesempatan Anda untuk membangun brand hosting sendiri tanpa modal besar dan tanpa ribet urusan teknis.",
  plans: [
    {
      id: "beginner",
      name: "Beginner",
      monthlyPrice: "Rp 78.625",
      annualPrice: "(Rp 943.500 / tahun)",
      specs: ["Kapasitas HD 5GB", "Akun 10", "CPU 2 Core", "Memory 3GB"],
    },
    {
      id: "intermediate",
      name: "Intermediate",
      monthlyPrice: "Rp 148.000",
      annualPrice: "(Rp 1.776.000 / tahun)",
      specs: ["Kapasitas HD 10GB", "Akun 20", "CPU 2 Core", "Memory 4GB"],
    },
    {
      id: "advanced",
      name: "Advanced",
      monthlyPrice: "Rp 286.750",
      annualPrice: "(Rp 3.441.000 / tahun)",
      featured: true,
      specs: ["Kapasitas HD 20GB", "Akun 40", "CPU 4 Core", "Memory 6GB"],
    },
    {
      id: "master",
      name: "Master",
      monthlyPrice: "Rp 370.000",
      annualPrice: "(Rp 4.440.000 / tahun)",
      specs: ["Kapasitas HD 30GB", "Akun 60", "CPU 4 Core", "Memory 8GB"],
    },
  ] satisfies ResellerPlan[],
  advantages: [
    {
      title: "Modal Super Hemat",
      description:
        "Anda tidak perlu membeli server, perangkat mahal, bahkan sewa data center.",
    },
    {
      title: "Tidak Perlu Keahlian Teknis",
      description:
        "Maintenance server, update sistem, dan keamanan? Tidak perlu khawatir, semua kami kelola.",
    },
    {
      title: "White Label for Branding",
      description:
        "Jual layanan hosting dengan nama brand Anda sendiri. Cocok untuk agensi, freelancer, atau pengusaha digital yang ingin naik level.",
    },
    {
      title: "Mudah",
      description:
        "Kelola akun klien dengan cepat, stabil, dan efisien menggunakan DirectAdmin versi terbaru.",
    },
    {
      title: "Dukungan Teknis",
      description:
        "Kami siap membantu, agar bisnis Anda tetap berjalan lancar setiap saat.",
    },
  ] satisfies AdvantageCard[],
};

export const VPS_DATA = {
  title: "Virtual Private Server (VPS)",
  description:
    "Virtual Private Server (VPS) memberikan solusi untuk kebutuhan akan web server yang lebih aman dan terdedikasi. Solusi murah dan mudah bagi pengguna untuk bisa memiliki data center pribadi tanpa harus memiliki perangkat server sendiri.",
  advantages: [
    "Server memiliki fasilitas backup UPS dan Genset",
    "Uptime network dan server di atas 99%",
    "Koneksi langsung ke IIX (Indonesia Internet Exchange) dan OpenIX",
    "Dukungan teknis 24 x 7",
    "30 mins commited Pre-define respond time (sejak call/email pertama dikirim)",
    "Gigabit Ethernet Port (UTP)",
    "Under 2 hours Relation time update (depend on the case/trouble)",
  ],
  specs: [
    "1 GB Memory",
    "30 GB SSD Storage",
    "1 Core CPU",
    "1 (satu) IP Publik",
    "OS by request",
  ],
  facilities: ["Traffic Monitoring", "FTP Account"],
  pricing: [
    { type: "Registrasi", price: "Rp 1.110.000,-" },
    { type: "Iuran Bulanan", price: "Rp 471.750,-" },
  ],
  terms: [
    "Jangka waktu berlangganan minimal 12 (dua belas) bulan.",
    "Jangka waktu installasi maksimal 7 (tujuh) hari kerja, terhitung dari pengembalian Form Aplikasi.",
    "Pembayaran pertama harus dibayar dimuka setelah formulir aplikasi ditanda tangani (Pembayaran pertama ini termasuk biaya Registrasi dan biaya bulan pertama).",
    "Pembayaran iuran bulanan dapat dilakukan dengan metode pembayaran Tunai, Autodebit atau Transfer.",
  ],
};

export const COLOCATION_DATA = {
  title: "Colocation Service",
  description:
    "Layanan sewa ruang server untuk menempatkan perangkat server anda di tempat yang aman dengan konektivitas yang handal, merupakan solusi lengkap bagi pengguna yang menginginkan kemudahan dan kenyamanan dalam manajemen perangkatnya sendiri tanpa terbebani pemeliharaan dan penyiapan infrastruktur yang rumit.",
  specs: [
    "Fasilitas backup listrik tanpa jeda, didukung UPS dan Genset.",
    "Terkoneksi langsung ke Melsa ISP yang memiliki direct-link ke IIX (Indonesia Internet Exchange) dan OpenIX, serta beberapa gateway Internasional lainnya.",
    "Uptime network di atas 99%.",
    "Sewa per U sesuai spesifikasi dalam tabel dimensi di atas.",
    "Gigabit Ethernet Port (UTP).",
    "Sudah termasuk pendaftaran domain (.id atau gTLD) untuk satu tahun pertama.",
  ],
  facilities: [
    "220 Volt AC dengan backup UPS dan Genset",
    "Air Conditioned: ruangan ber-AC 24 jam",
    "1 IP publik statik per server",
    "MRTG (Traffic Monitoring)",
    "Layanan Customer Service via WhatsApp.",
  ],
  registrationFee: "Rp 1.110.000,-",
  pricingRows: [
    {
      dimension: "1 U",
      powerCapacity: "2 Ampere",
      powerSocket: "2 Power Socket",
      monthlyNote: "Silahkan menghubungi Customer Service Nama.",
    },
    {
      dimension: "7U (Shared)",
      powerCapacity: "4 Ampere",
      powerSocket: "6 Power Socket",
      monthlyNote: "Silahkan menghubungi Customer Service Nama.",
    },
    {
      dimension: "7U (Subrack)",
      powerCapacity: "4 Ampere",
      powerSocket: "6 Power Socket",
      monthlyNote: "Silahkan menghubungi Customer Service Nama.",
    },
    {
      dimension: "1 Rack (45U)",
      powerCapacity: "6 Ampere",
      powerSocket: "12 Power Socket",
      monthlyNote: "Silahkan menghubungi Customer Service Nama.",
    },
  ] satisfies ColocationRow[],
  notes: [
    "Saat pemasangan perangkat, tim teknis akan membantu.",
    "Bantuan System Administration hanya untuk konsultasi yang sifatnya terbatas.",
    "Keperluan IP tambahan pelanggan disesuaikan kebutuhan setelah disetujui pihak Namahosting dengan tambahan biaya.",
    "Dukungan teknis dan monitoring 24 jam x 7 hari untuk pengecekan fisik, MRTG dan helpdesk.",
    "Harga sewa colocation belum termasuk bandwidth.",
    "Tarikan kabel dari rak maksimal 2 kabel (ke rak lain atau ke rak meet-me).",
    "Tarikan kabel ke luar / kedalam ruangan colocation dikenakan biaya Rp 330.000,-/tahun per 2 core.",
  ],
  terms: [
    "Jangka waktu instalasi maksimal 7 (tujuh) hari kerja, terhitung dari pengembalian Form Aplikasi.",
    "Tanggal sewa space rack adalah tanggal yang diajukan oleh Pelanggan dan disepakati oleh Namahosting.",
    "Jangka waktu berlangganan minimal 12 (dua belas) bulan terhitung sejak tanggal aktivasi sewa space rack.",
    "Jangka waktu berlangganan otomatis diperpanjang masa berlakunya untuk 12 bulan berikutnya dengan menggunakan harga bulanan yang sama, kecuali pelanggan menginginkan pengakhiran jangka waktu berlangganan dengan mengirimkan pemberitahuan tertulis paling lambat 90 hari kalender sebelum tanggal berakhirnya perjanjian.",
    "Pembayaran pertama dibayar dimuka setelah formulir aplikasi ditanda tangani (Pembayaran pertama termasuk biaya Registrasi dan biaya bulan pertama).",
    "Pembayaran iuran bulanan dapat dilakukan dengan metode pembayaran Tunai, Autodebit atau Transfer.",
  ],
};

export const EMAIL_HOSTING_DATA = {
  title: "Hosting E-mail",
  description:
    "Layanan email hosting adalah solusi untuk bisnis atau individu yang membutuhkan alamat email profesional dengan nama domain milik sendiri. Tersedia dengan fitur kapasitas penyimpanan email yang cukup besar dan dapat diatur sendiri, akses email dari mana saja melalui webmail atau klien email seperti Outlook atau Thunderbird.",
  plans: [
    {
      id: "mail-eco",
      name: "Mail Eco",
      monthlyPrice: "Rp 49.500",
      specs: [
        "Kapasitas HD 500MB",
        "Gratis Nama Domain*",
        "Setup Gratis",
        "Traffik Bulanan Unlimited",
        "Akses cPanel",
        "E-mail 30 Akun",
        "Mailing List E-mail 1",
        "Webmail",
        "E-mail Filtering",
        "E-mail Forwarding",
        "Auto Responder",
        "Virus Scanner",
      ],
    },
    {
      id: "mail-office",
      name: "Mail Office",
      monthlyPrice: "Rp 66.000",
      specs: [
        "Kapasitas HD 1GB",
        "Gratis Nama Domain*",
        "Setup Gratis",
        "Traffik Bulanan Unlimited",
        "Akses cPanel",
        "E-mail 100 Akun",
        "Mailing List E-mail 20",
        "Webmail",
        "E-mail Filtering",
        "E-mail Forwarding",
        "Auto Responder",
        "Virus Scanner",
      ],
    },
  ] satisfies EmailPlan[],
  footnote:
    "* Paket Mail Eco dan Mail Office untuk pembayaran 1 tahun dimuka, gratis domain .web.id / .sch.id / .ac.id / .or.id / .my.id / .biz.id (Selama Masa Promosi).",
  extraFacility:
    "Tambahan quota untuk Paket Mail Office : Rp 27.500 / Gb",
};

export const WEB_DEVELOPMENT_DATA = {
  title: "Web Development",
  description:
    "Tim Web Development NAMA menyediakan jasa desain web berkualitas tinggi dan kreatif. Mengerjakan berbagai aplikasi berbasis web programming seperti E-commerce, database, On-line Shopping, ERP, dan lain-lain. Dengan sistem tailor-made, dapat memberikan solusi yang tepat bagi kebutuhan website pelanggan.",
  advantages: [
    {
      title: "Fleksibilitas Desain & Paket",
      description:
        "Fleksibilitas desain dan paket website yang dapat dipilih sesuai kebutuhan bisnis Anda.",
    },
    {
      title: "Termasuk Hosting & Domain",
      description:
        "Sudah termasuk penanganan hosting dan pengurusan domain secara menyeluruh.",
    },
    {
      title: "Tailor-Made & Desain Unik",
      description:
        "Tailor-made dan desain unik yang disesuaikan khusus untuk setiap klien.",
    },
    {
      title: "Tim Berpengalaman",
      description:
        "Ditangani langsung oleh desainer dan programmer berpengalaman.",
    },
    {
      title: "Harga Kompetitif",
      description:
        "Penawaran harga yang kompetitif dengan kualitas pengembangan profesional.",
    },
  ] satisfies AdvantageCard[],
  portfolioNote:
    "Daftar kumpulan website yang telah dikembangkan bersama klien NamaHosting. Hubungi tim kami untuk melihat studi kasus dan portofolio terbaru sesuai industri Anda.",
};

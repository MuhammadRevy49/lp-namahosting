export interface DomainAllocationItem {
  extension: string;
  purpose: string;
}

export interface DomainLifecycleStage {
  name: string;
  duration: string;
  calculation?: string;
  description: string;
}

export const SYARAT_KETENTUAN_DATA = {
  title: "Syarat dan Ketentuan",
  description:
    "Ketentuan umum, ketentuan spesifik, kebijakan peruntukan, ketentuan penamaan, serta siklus nama domain di layanan NamaHosting.",
  ketentuanUmum: [
    "Pendaftaran berdasarkan prinsip ”nama domain diberikan pada yang mendaftar lebih dahulu dan memenuhi ketentuan” – first come first served.",
    "Pendaftaran dapat dilakukan oleh pemakai nama domain sendiri atau diwakili oleh pihak lain yang ditunjuk oleh pemakai nama domain.",
    "NAMA Domain hanya mengelola nama domain dan tidak mengelola alamat IP, in-addr domain, dan konektivitas internet pemakai nama domain.",
    "Jika terjadi perselisihan dalam pendaftaran dan penggunaan nama domain, akan diselesaikan sesuai dengan Kebijakan Registry (PANDI) tentang PPND (Penyelesaian Perselisihan Nama Domain) dan ketentuan peraturan perundangan Republik Indonesia. NAMA akan melaksanakan hasil keputusan penyelesaian sengketa yang sudah memiliki kekuatan hukum tetap.",
  ],
  ketentuanSpesifik: [
    {
      label: "Kriteria Penamaan",
      text: "Pendaftaran domain harus memenuhi kriteria penamaan berdasarkan itikad baik yang rinciannya dapat dilihat di Ketentuan Penamaan.",
    },
    {
      label: "Biaya pendaftaran/perpanjangan",
      text: "Pendaftaran dan/atau perpanjangan dikenakan biaya sesuai dengan jenis nama domain yang rinciannya dapat dilihat di Persyaratan dan Biaya.",
    },
    {
      label: "Dokumen pendukung",
      text: "Diperlukan KTP penanggung jawab dari nama domain yang didaftarkan (atau identitas resmi lain yang berlaku) dan dokumen sesuai dengan ketentuan untuk jenis nama domain yang rinciannya dapat dilihat di Persyaratan dan Biaya.",
    },
  ],
  kebijakanIntro:
    "Pendaftaran nama domain internet Indonesia dilakukan sesuai dengan peruntukan yaitu:",
  kebijakanItems: [
    {
      extension: ".ID",
      purpose:
        "Untuk orang perorangan ataupun komersial, badan usaha dan sejenisnya",
    },
    {
      extension: ".CO.ID",
      purpose: "Untuk komersial, badan usaha dan sejenisnya",
    },
    {
      extension: ".AC.ID",
      purpose: "Untuk akademik, universitas, perguruan tinggi dan sejenisnya",
    },
    {
      extension: ".SCH.ID",
      purpose: "Untuk sekolah",
    },
    {
      extension: ".OR.ID",
      purpose: "Untuk organisasi selain organisasi di atas",
    },
    {
      extension: ".WEB.ID",
      purpose: "Untuk pribadi atau komunitas",
    },
    {
      extension: ".MY.ID",
      purpose: "Untuk pribadi atau komunitas",
    },
    {
      extension: ".BIZ.ID",
      purpose: "Untuk bisnis / UMKM",
    },
  ] satisfies DomainAllocationItem[],
  ketentuanPenamaan: [
    "Nama domain terdiri dari huruf (A-Z, a-z), angka (0-9), dan karakter hyphen (“-”). Karakter hyphen tidak boleh digunakan sebagai awalan atau akhiran, serta sebagai karakter ketiga dan keempat secara berurutan.",
    "Penamaan nama domain dapat menggunakan huruf, angka, atau kombinasi huruf dan angka.",
    "Nama domain terdiri dari minimal 3 karakter dan maksimal 63 karakter.",
    "Khusus nama domain .ID terdiri dari minimal 5 karakter dan maksimal 63 karakter.",
    "Pendaftaran nama domain .ID kurang dari 5 karakter diperbolehkan dengan mengikuti ketentuan yang ditetapkan oleh PANDI.",
    "Tidak melanggar HaKI (harus melampirkan surat izin dari perusahaan terkait apabila menggunakan nama/merek).",
    "Tidak menggunakan nama yang menunjukkan nama geografis, mencakup nama negara/bangsa, kota dan wilayah geografis (provinsi, kabupaten/kota).",
    "Tidak menggunakan nama terkait jabatan/institusi pemerintahan seperti “Presiden”, “Gubernur”, “Walikota”, “Bupati”, atau variasi kata yang memberikan kesan sebagai atau mewakili institusi/instansi pemerintah. Contoh: presiden.id, presiden.co.id, kemtan.id, kemtan.co.id, kominfo.id, kominfo.co.id.",
    "Tidak menggunakan nama terkait Internet/Teknologi informasi seperti: www. http, ICANN, IANA, NIC, PANDI, PPND, REGISTER, URL, test, localhost, example, contoh, invalid, gtld, cctld.",
    "Tidak menggunakan kata-kata yang tidak pantas, tidak sopan, kasar, yang tidak sesuai dengan norma, agama, sosial-budaya, adat-istiadat, kesusilaan, ketertiban umum, kearifan lokal, dan SARA, serta dapat menimbulkan permasalahan dan ketidakharmonisan sosial.",
    "Tidak menggunakan nama berbasis persaingan bisnis atau beritikad tidak baik. Nama domain yang mirip atau memberi kesan identik dengan nama terdaftar, merek, yang berpotensi menimbulkan masalah atau tidak sesuai dengan peraturan perundangan.",
    "Tidak menggunakan nama tokoh Presiden/Wakil RI, Mantan Presiden/Wakil RI, kecuali didaftarkan oleh pihak yang bersangkutan atau ahli warisnya. Nama harus lengkap atau sesuai dengan KTP.",
    "Tidak menggunakan nama terkait nama Kementerian dan Lembaga Pemerintah, kecuali didaftarkan oleh lembaga yang bersangkutan.",
    "Tidak menggunakan nama terkait situs sejarah dan budaya nasional, kecuali didaftarkan oleh pengelola resmi situs tersebut, seperti: borobudur.id, prambanan.id.",
    "Tidak menggunakan nama partai politik dan singkatan hurufnya yang terdaftar di Kementerian Hukum dan HAM.",
  ],
  siklusDomain: [
    {
      name: "Auto Renewal Period",
      duration: "35 hari dari tanggal aktif nama domain berakhir.",
      description:
        "Pada periode ini, Pelanggan masih dapat melakukan perpanjangan nama domain dan masih dikenakan biaya normal sampai dengan nama domain dihapus.",
    },
    {
      name: "Redemption Period",
      duration: "30 hari dari tanggal berakhir masa auto renewal.",
      calculation:
        "Perhitungan: (Tanggal berakhir nama domain + 35 hari auto renewal period + 30 hari redemption period).",
      description:
        "Dalam periode ini, Pelanggan hanya dapat melakukan perpanjangan nama domain melalui proses “restore” dengan biaya yaitu biaya perpanjangan + denda sesuai ketentuan yang diatur oleh PANDI (Pengelola Nama Domain Internet Indonesia).",
    },
    {
      name: "Pending Delete",
      duration: "7 hari dari tanggal berakhir masa redemption.",
      calculation:
        "Perhitungan: (Tanggal berakhir nama domain + 35 hari auto renewal period + 30 hari redemption period + 7 hari pending delete).",
      description:
        "Pada tahap ini, Pelanggan tidak dapat melakukan perpanjangan nama domain baik proses renewal maupun restore. Domain akan tersedia (available) kembali setelah masa 7 hari pending delete berakhir.",
    },
  ] satisfies DomainLifecycleStage[],
};

export interface RegulasiDocument {
  title: string;
  isNew?: boolean;
  pdfUrl?: string;
}

export interface RegulasiCategory {
  id: string;
  title: string;
  documents: RegulasiDocument[];
}

export const REGULASI_DATA = {
  title: "Regulasi",
  description:
    "Kumpulan dokumen kebijakan dan regulasi resmi pengelolaan nama domain yang dapat diunduh dalam format PDF.",
  categories: [
    {
      id: "kebijakan-umum-nama-domain",
      title: "Kebijakan Umum Nama Domain",
      documents: [
        { title: "Kebijakan Umum Nama Domain versi 6.0 (bilingual)", isNew: true },
        { title: "Kebijakan Umum Nama Domain versi 5.2 (bilingual)" },
        { title: "Kebijakan Umum Nama Domain versi 5.1 (bilingual)" },
      ],
    },
    {
      id: "kebijakan-pendaftaran-nama-domain",
      title: "Kebijakan Pendaftaran Nama Domain",
      documents: [
        { title: "Kebijakan Pendaftaran Nadom versi 8.0 (bilingual)", isNew: true },
        { title: "Kebijakan Umum Nama Domain versi 7.0 (bilingual)" },
        { title: "Kebijakan Pendaftaran Nadom versi 6.3 (bilingual)" },
        { title: "Kebijakan Pendaftaran Nadom versi 6.2 (bilingual)" },
      ],
    },
    {
      id: "kebijakan-kode-praktek",
      title: "Kebijakan Kode Praktek",
      documents: [
        { title: "Kebijakan Kode Praktek versi 2.0 (bilingual)", isNew: true },
        { title: "Kebijakan Kode Praktek versi 1.1 (bilingual)" },
      ],
    },
    {
      id: "kebijakan-definisi-umum",
      title: "Kebijakan Definisi Umum",
      documents: [
        { title: "Kebijakan Definisi Umum versi 3.1 (bilingual)", isNew: true },
        { title: "Kebijakan Definisi Umum versi 3.0 (bilingual)" },
        { title: "Kebijakan Definisi Umum versi 2.1 (bilingual)" },
      ],
    },
    {
      id: "kebijakan-penyelesaian-perselisihan",
      title: "Kebijakan Penyelesaian Perselisihan Nama Domain",
      documents: [
        {
          title: "Kebijakan Penyelesaian Perselisihan Nama Domain versi 7.1 (bilingual)",
          isNew: true,
        },
        { title: "Kebijakan Penyelesaian Perselisihan Nama Domain versi 7.0 (bilingual)" },
        { title: "Kebijakan Penyelesaian Perselisihan Nama Domain versi 6.0 (bilingual)" },
      ],
    },
    {
      id: "kebijakan-jaminan-registran",
      title: "Kebijakan Jaminan Registran",
      documents: [
        { title: "Kebijakan Jaminan Registran versi 2.0 (bilingual)", isNew: true },
        { title: "Kebijakan Jaminan Registran versi 1.1 (bilingual)" },
      ],
    },
    {
      id: "kebijakan-perlindungan-data-pribadi",
      title: "Kebijakan Perlindungan Data Pribadi",
      documents: [
        { title: "Kebijakan Perlindungan data Pribadi versi 2.0 (bilingual)", isNew: true },
        { title: "Kebijakan Perlindungan data Pribadi versi 1.2 (bilingual)" },
        { title: "Kebijakan Perlindungan data Pribadi versi 1.1 (bilingual)" },
      ],
    },
    {
      id: "kebijakan-penanganan-keluhan",
      title: "Kebijakan Penanganan Keluhan",
      documents: [
        { title: "Kebijakan Penanganan Keluhan versi 2.0 (bilingual)", isNew: true },
        { title: "Kebijakan Penanganan Keluhan versi 1.0 (bilingual)" },
      ],
    },
  ] satisfies RegulasiCategory[],
};

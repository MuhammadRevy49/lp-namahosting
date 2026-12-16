# TUGAS: Redesign Hero Section Landing Page (Namahosting.id)

Kamu adalah agent coding di VS Code. Tugasmu: **mengubah hero section landing page agar tampilannya sama dengan gambar referensi**, lengkap dengan navbar transparan, slider banner, dan kartu pencarian domain.

- **Referensi UI:** `dev/Referensi_Hero_Section.png` (screenshot 1366×768). Buka gambar ini dan jadikan acuan utama.
- **Asset slider:** `dev/slider/jpg/` berisi 3 gambar banner (ukuran lebar, sudah punya ruang kosong di atas untuk navbar).
- **Folder `dev/` hanya penyimpanan sementara.** Jangan dipakai sebagai lokasi production. Salin asset ke lokasi production (lihat bagian 3). Jangan hapus atau memindahkan isi `dev/`.

Angka ukuran di dokumen ini adalah hasil ukur dari screenshot 1366×768, jadi bersifat pendekatan. Kalau tidak cocok dengan gambar referensi, **ikuti gambar referensi**.

---

## 1. Aturan Main

1. **Jangan merusak fungsi yang sudah ada.** Form cek domain (action/endpoint, nama field, validasi, JS yang sudah ada), semua link menu, dan link "Daftar Sekarang" harus tetap bekerja. Yang diubah hanya struktur tampilan dan style. Kalau perlu mengubah markup form, pertahankan `name`, `id`, dan `action` aslinya.
2. **Pakai teknologi yang sudah dipakai proyek.** Jangan menambah framework atau library berat. Slider ditulis dengan JavaScript biasa (vanilla). Pengecualian: kalau proyek sudah memakai library slider (mis. Swiper), pakai itu.
3. **Ikuti konvensi proyek:** gaya penulisan CSS yang ada (Tailwind, SCSS, CSS biasa, CSS modules), struktur folder, dan komponen yang sudah ada. Pakai ulang design token atau variabel warna brand kalau sudah ada.
4. **Jangan menyentuh bagian di luar hero dan navbar**, kecuali untuk menyesuaikan jarak section tepat di bawah hero (lihat 4.4).
5. **Kalau ada keraguan kecil, ambil asumsi paling masuk akal dan catat di laporan akhir.** Berhenti dan bertanya hanya untuk hal berisiko (mis. akan menimpa atau menghapus file yang sudah ada).

---

## 2. Langkah 0: Audit Proyek (lakukan sebelum mengedit)

1. Deteksi stack proyek (HTML statis, Laravel/Blade, Next.js, Nuxt, Vite/React/Vue, WordPress, dll.) dan build tool-nya.
2. Cari file hero section dan navbar saat ini (template, komponen, CSS, JS). Catat path-nya.
3. Cari logo yang dipakai di navbar. Pastikan ada versi untuk **latar gelap** (teks "hosting.id" putih, huruf N dan "ama" merah). Kalau hanya ada versi untuk latar terang, **jangan membuat logo sendiri.** Pakai yang ada dulu dan laporkan di akhir bahwa versi putih perlu disediakan.
4. Cari form cek domain yang ada dan catat logikanya (endpoint, field, JS terkait).
5. Lihat isi `dev/slider/jpg/`: daftar file, dimensi (px), dan ukuran file. **Buka tiap gambar dan cocokkan berdasarkan isinya, bukan berdasarkan nama file.**
6. Tulis rencana singkat (maksimal 10 baris): file apa yang akan dibuat atau diubah. Lalu langsung kerjakan.

---

## 3. Asset Slider: Lokasi Production & Optimasi

### 3.1 Lokasi tujuan (sesuaikan dengan stack hasil audit)

| Stack | Lokasi production yang disarankan |
|---|---|
| HTML/CSS statis | `assets/img/hero/` (sesuaikan dengan pola folder asset yang sudah ada) |
| Laravel | `public/images/hero/`, atau `resources/images/hero/` kalau proyek memakai Vite untuk asset |
| Next.js | `public/images/hero/` |
| Vite (React/Vue) | `src/assets/images/hero/` kalau di-import, atau `public/images/hero/` kalau dirujuk lewat URL |
| WordPress (tema) | `<tema>/assets/images/hero/` |

Kalau proyek sudah punya folder asset gambar, **ikuti folder itu** dan buat subfolder `hero/` di dalamnya.

### 3.2 Aturan penamaan

- huruf kecil, kebab-case, tanpa spasi atau karakter khusus
- deskriptif dan berurutan, contoh:
  - `hero-slide-1-umkm-naik-kelas.jpg`
  - `hero-slide-2-update-harga-domain-id.jpg`
  - `hero-slide-3-promo-launching-ai-id.jpg`
- Kalau di `dev/slider/jpg/` ada beberapa ukuran (mis. 2560 px dan 1920 px), salin keduanya dengan akhiran lebar: `...-1920.jpg`, `...-2560.jpg`.

### 3.3 Optimasi (kerjakan kalau tool tersedia di mesin, kalau tidak, catat sebagai rekomendasi)

- **Salin** (bukan pindahkan) dari `dev/slider/jpg/` ke lokasi production.
- Target ukuran file: ≤ 250 KB per gambar di lebar 1920 px (JPG progressive, kualitas sekitar 78–82).
- Buat varian **WebP** (dan AVIF kalau mudah) dengan nama dasar yang sama, lalu sajikan lewat `<picture>`, dengan JPG sebagai fallback.
- Pakai `srcset` + `sizes="100vw"` kalau ada lebih dari satu lebar.
- Selalu isi atribut `width` dan `height` pada `<img>` (rasio asli gambar) supaya tidak terjadi layout shift.

### 3.4 Urutan slide dan teks alternatif (alt)

Teks pada banner ada di dalam gambar, jadi **alt harus mewakili isi teksnya** (penting untuk aksesibilitas dan SEO).

| Urutan | Isi banner | `alt` |
|---|---|---|
| 1 (tampil pertama, sesuai referensi) | "Saatnya UMKM Naik KELAS", "Beli Domain Ekstensi Apapun GRATIS Hosting!" | `Saatnya UMKM Naik Kelas. Beli domain ekstensi apapun GRATIS hosting!` |
| 2 | "UPDATE HARGA, Khusus Domain .ID per 1 Desember 2026" | `Update harga khusus domain .ID per 1 Desember 2026` |
| 3 | "PROMO LAUNCHING DOMAIN AI.ID", harga coret Rp100.000, Rp79.000* | `Promo launching domain AI.ID, Rp79.000 dari harga normal Rp100.000 (syarat dan ketentuan berlaku)` |

Simpan data slide dalam satu tempat (array/objek config atau data attribute), supaya menambah slide baru cukup menambah satu entri. Setiap slide boleh punya `href` opsional. **Kalau URL tujuan belum diketahui, kosongkan dan beri komentar TODO.** Jangan mengarang URL.

---

## 4. Spesifikasi Visual (acuan: referensi 1366×768)

### 4.1 Struktur halaman

```
<body>
  <header class="site-header">   ← navbar, transparan, melayang di atas hero
  <main>
    <section class="hero">        ← slider full-width, tinggi ±517px
    <div class="hero-search">     ← kartu pencarian domain, menimpa bagian bawah hero
    ... section berikutnya (latar putih)
```

- Latar halaman di bawah hero: putih keabu-abuan `#FDFDFE`.
- Navbar **tidak** mengambil ruang sendiri: ia `position: absolute/fixed` di atas gambar hero. Jangan beri `padding-top` pada body hanya demi navbar.

### 4.2 Navbar

| Properti | Nilai (pendekatan) |
|---|---|
| Posisi | `fixed` atau `sticky` di paling atas, `z-index` tinggi, lebar penuh |
| Tinggi | ±80px di desktop (logo, menu, dan tombol rata tengah vertikal) |
| Latar awal | **transparan**, di atas gambar hero. Tambahkan gradien gelap tipis di atas hero (`linear-gradient(to bottom, rgba(5,12,25,.55), transparent)`, tinggi ±140px) supaya teks tetap terbaca di atas gambar apa pun |
| Container | `max-width` ±1320px, padding kiri-kanan ±60px di 1366px (gunakan `clamp(16px, 4.4vw, 60px)`) |
| Kiri | Logo Namahosting.id, tinggi ±34–36px |
| Tengah | Menu: **Beranda, Layanan ▾, Promo ▾, Control Panel ▾, Aturan ▾, Bantuan ▾, Kontak**. Teks putih ±16px, jarak antar item ±32px, ikon chevron kecil (±12px) dengan opacity ±.6, `text-shadow: 0 1px 2px rgba(0,0,0,.35)`. Posisi menu rata tengah halaman |
| Kanan | Tombol **"Daftar Sekarang"**: latar merah brand, teks putih ±15px medium, tinggi ±43px, padding horizontal ±18px, `border-radius: 8px`. Hover: merah lebih gelap. Fokus: ring jelas |
| State scroll | Setelah scroll > ±16px: latar jadi `rgba(11,24,44,.92)` + `backdrop-filter: blur(10px)` + bayangan halus, tinggi mengecil ke ±68px, transisi ±250ms |
| Dropdown | Item dengan ▾ membuka submenu (hover + klik + keyboard di desktop). **Pakai submenu yang sudah ada kalau sudah ada.** Panel submenu: latar putih, radius 12px, bayangan halus |

Gunakan font menu yang sudah dipakai proyek. Di referensi, menu tampak memakai Open Sans atau sejenisnya.

### 4.3 Hero slider

| Properti | Nilai |
|---|---|
| Lebar | 100% viewport (full-bleed, **tanpa garis atau border di kiri-kanan**) |
| Tinggi | `clamp(440px, 37.8vw, 700px)`, yaitu ±517px di 1366px (tinggi hero di referensi) |
| Gambar | `object-fit: cover; object-position: center;` memenuhi seluruh area hero. Teks banner ada di dalam gambar |
| Transisi | **Crossfade** ±600ms (bukan slide geser) |
| Autoplay | Ganti slide tiap 5 detik |
| Indikator | Titik kecil (8px, putih opacity .5, yang aktif opacity 1 dan memanjang ke 24px) di tengah-bawah hero, **di atas area yang tertutup kartu pencarian** (mis. `bottom: 76px`). Tampilannya halus supaya tidak mengganggu |
| Panah prev/next | Tombol bulat kecil di kiri dan kanan, **hanya muncul saat hover/fokus** di desktop (opacity 0 → 1). Tidak tampil di referensi, jadi jangan dibuat mencolok |
| Slide pertama | Dimuat langsung (eager), dengan `fetchpriority="high"` |
| Slide lain | `loading="lazy"` |

### 4.4 Kartu pencarian domain

Kartu ini **menimpa bagian bawah hero** sedalam ±49px (top kartu di y≈468, bawah hero di y≈517 pada referensi), lalu sisanya masuk ke area putih.

Cara implementasi yang disarankan: letakkan kartu **setelah** hero di alur normal, dengan `margin-top: -49px; position: relative; z-index: 5`. Dengan begitu section di bawahnya otomatis turun mengikuti tinggi kartu, tanpa angka magis.

**Wadah kartu (luar):**

| Properti | Nilai |
|---|---|
| Lebar | `min(704px, 100% - 32px)`, rata tengah |
| Tinggi | ±167px (ikuti isi) |
| Latar | `#F5F7FC` (hampir putih kebiruan), sedikit transparan boleh (`rgba(245,247,252,.96)`) |
| Border | 1px `#E4E8F2` |
| Radius | ±32px |
| Padding | ±16px (bawah ±19px) |

**Bar pencarian (dalam):**

| Properti | Nilai |
|---|---|
| Latar | putih, `border-radius: 16px`, tinggi ±72px, padding ±11px, bayangan `0 8px 24px rgba(15,32,56,.12)` |
| Susunan | satu baris flex: **input** (melebar) + **select ekstensi** + **tombol** |
| Input | Tanpa border, placeholder `Cari nama domain, contoh: tokobaju` (abu-abu kebiruan ±`#8A94A6`, ±16px), padding kiri ±28px |
| Select ekstensi | Lebar ±107px, tinggi ±50px, latar `#EEF2F8`, radius 12px, teks monospace tebal (mis. `.id`), warna navy gelap |
| Tombol "Cek Domain" | Lebar ±141px, tinggi ±50px, latar merah brand, teks putih semibold ±16px, radius 12px. Jarak ke select ±8px |

> Di referensi, jarak bar ke tepi kanan kartu sedikit lebih besar daripada ke tepi kiri. **Buat simetris** (padding kiri = kanan).

**Chip ekstensi (di bawah bar):**

| Item | Latar | Teks |
|---|---|---|
| `.id` (aktif) | merah brand | putih |
| `.co.id`, `.my.id`, `.ai.id`, `.com` | navy `#2B4068` | putih |
| `+20 ekstensi` | abu-biru `#6F7E9C` | `#E6EAF4` |

Semua chip: berbentuk pil (radius penuh), tinggi ±26px, padding horizontal ±14px, font **monospace** ±12px tebal, jarak antar chip ±8px, rata kiri sejajar tepi bar.

Perilaku chip:
- Klik chip → ubah nilai select ekstensi dan pindahkan status aktif (merah). Select dan chip harus selalu sinkron.
- `+20 ekstensi` → pakai perilaku yang sudah ada di proyek (modal atau dropdown daftar ekstensi). Kalau belum ada, buat dropdown sederhana yang berisi ekstensi dari opsi select.
- Chip harus berupa `<button type="button">` (bisa difokus dan dioperasikan keyboard).

Font di referensi untuk kartu ini tampak seperti **Plus Jakarta Sans** (placeholder dan tombol) dan **JetBrains Mono** (chip dan select). **Kalau proyek sudah punya font sendiri, pakai itu.** Kalau belum, pakai kedua font tadi dari Google Fonts (`display=swap`, hanya bobot yang dipakai).

### 4.5 Responsif

| Breakpoint | Perilaku |
|---|---|
| ≥ 1025px | Seperti spesifikasi di atas |
| 769–1024px | Menu navbar jadi hamburger. Tombol "Daftar Sekarang" tetap terlihat di header. Tinggi hero ±`clamp(400px, 46vw, 520px)` |
| ≤ 768px | Hamburger membuka panel penuh (latar navy gelap, submenu berbentuk accordion, tombol "Daftar Sekarang" di dalam panel). Kartu pencarian: lebar `calc(100% - 24px)`, radius 24px. Input satu baris penuh, di bawahnya select + tombol berdampingan. Chip membungkus ke baris berikutnya atau bisa di-scroll horizontal |
| Target sentuh | Minimal 44×44px |

**Catatan asset mobile:** gambar banner saat ini dibuat untuk desktop (teks ada di dalam gambar, sehingga di layar sempit teksnya bisa terpotong di kiri-kanan). Siapkan struktur `<picture>` dengan `<source media="(max-width: 768px)">` untuk gambar versi mobile, **tapi jangan merujuk file yang belum ada**. Tinggalkan komentar `TODO: tambahkan gambar mobile (rasio ±4:5, lebar 1080px)` dan pastikan situs tetap jalan memakai gambar desktop sebagai fallback. Beritahu di laporan akhir bahwa gambar mobile belum tersedia.

---

## 5. Perilaku Slider (detail)

- Autoplay 5 detik; **berhenti sementara saat** mouse hover, elemen di dalam slider mendapat fokus, atau tab browser tidak aktif (`visibilitychange`).
- Hormati `prefers-reduced-motion: reduce`: matikan autoplay, transisi menjadi instan.
- Dukungan swipe kiri/kanan di perangkat sentuh (ambang ±40px).
- Navigasi keyboard: tombol panah kiri/kanan saat slider atau titik indikator difokus.
- Titik indikator berupa `<button>` dengan `aria-label="Tampilkan slide 2 dari 3"` dan `aria-current="true"` pada yang aktif.
- Slide non-aktif: `aria-hidden="true"` dan tidak bisa difokus (`inert` atau `tabindex="-1"` pada link di dalamnya).
- Wadah: `role="region"`, `aria-roledescription="carousel"`, `aria-label="Banner promo"`.
- Muat slide berikutnya (preload) sebelum giliran tampil supaya crossfade tidak berkedip.
- Loop tanpa henti (slide terakhir lanjut ke slide pertama).

---

## 6. Aksesibilitas, SEO, dan Performa

- Hanya **satu `<h1>`** di halaman. Karena teks banner ada di dalam gambar dan slide berganti, buat `<h1>` yang **tersembunyi secara visual** (class `sr-only`) berisi tagline halaman, mis. `Namahosting.id — Domain dan Hosting untuk UMKM`. Kalau halaman sudah punya `<h1>`, jangan menambah yang kedua.
- Kontras teks navbar harus terbaca di atas gambar (lihat gradien di 4.2). Fokus keyboard harus terlihat jelas (`:focus-visible`).
- Gambar slide pertama adalah elemen LCP: beri `fetchpriority="high"`, dan tambahkan `<link rel="preload" as="image">` kalau stack mendukung. Jangan memuat semua slide sekaligus.
- Hindari layout shift: hero punya tinggi tetap (lihat 4.3) dan gambar punya `width`/`height`.
- Font: `display=swap`, muat hanya bobot yang dipakai.
- Animasi hanya memakai `opacity` dan `transform`.

---

## 7. Kerangka Acuan (sesuaikan dengan stack, jangan disalin mentah)

```html
<section class="hero" aria-roledescription="carousel" aria-label="Banner promo">
  <div class="hero__slides">
    <picture class="hero__slide is-active">
      <!-- TODO: <source media="(max-width: 768px)" srcset="...mobile..."> -->
      <source type="image/webp" srcset="/images/hero/hero-slide-1-umkm-naik-kelas-1920.webp 1920w, /images/hero/hero-slide-1-umkm-naik-kelas-2560.webp 2560w" sizes="100vw">
      <img src="/images/hero/hero-slide-1-umkm-naik-kelas-1920.jpg"
           alt="Saatnya UMKM Naik Kelas. Beli domain ekstensi apapun GRATIS hosting!"
           width="2560" height="820" fetchpriority="high" decoding="async">
    </picture>
    <!-- slide 2 & 3: loading="lazy", aria-hidden="true" -->
  </div>
  <div class="hero__dots" role="group" aria-label="Pilih slide"> … </div>
</section>

<div class="hero-search"> … form cek domain (pertahankan action/name/id yang sudah ada) … </div>
```

```css
:root{
  /* nilai pendekatan dari screenshot; pakai token brand proyek kalau sudah ada */
  --brand-red:#DC2026;
  --brand-red-hover:#B91C22;
  --navy-900:#0E1D33;
  --navy-700:#2B4068;
  --slate-500:#6F7E9C;
  --surface:#F5F7FC;
  --page-bg:#FDFDFE;
  --hero-overlap:49px;
}
.hero{ position:relative; height:clamp(440px,37.8vw,700px); overflow:hidden; background:var(--navy-900); }
.hero__slide{ position:absolute; inset:0; opacity:0; transition:opacity .6s ease; }
.hero__slide.is-active{ opacity:1; }
.hero__slide img{ width:100%; height:100%; object-fit:cover; object-position:center; display:block; }
.hero-search{ position:relative; z-index:5; margin:calc(var(--hero-overlap) * -1) auto 0; width:min(704px,100% - 32px); }
@media (prefers-reduced-motion:reduce){ .hero__slide{ transition:none; } }
```

---

## 8. Verifikasi (wajib sebelum menyatakan selesai)

Jalankan proyek dan cek di browser pada lebar **1366, 1920, 1024, 768, dan 390 px**. Bandingkan lebar 1366 dengan `dev/Referensi_Hero_Section.png`.

Checklist penerimaan:

- [ ] Navbar transparan di atas gambar hero. Menu, logo, dan tombol sejajar dan sama dengan referensi.
- [ ] Setelah scroll, navbar berubah menjadi latar gelap dan tetap terbaca.
- [ ] Banner memenuhi lebar layar penuh, tanpa garis atau area kosong di kiri-kanan.
- [ ] Tinggi hero ±517px di 1366px, dan teks banner tidak tertutup navbar.
- [ ] Kartu pencarian menimpa bagian bawah hero sekitar 49px, rata tengah, dengan radius dan bayangan seperti referensi.
- [ ] Chip ekstensi tersinkron dengan select. Form cek domain tetap berfungsi seperti sebelumnya.
- [ ] Slider berganti otomatis dengan crossfade, bisa di-swipe, bisa dioperasikan keyboard, dan berhenti saat hover.
- [ ] Tidak ada error di console dan tidak ada 404 asset.
- [ ] Tidak ada layout shift saat gambar dimuat.
- [ ] Tampilan 768 dan 390 px rapi: hamburger berfungsi, kartu tidak meluber.
- [ ] Section di bawah hero tidak tertimpa kartu dan jaraknya wajar.

---

## 9. Laporan Akhir yang Diminta

Setelah selesai, tulis ringkasan singkat berisi:

1. Daftar file yang dibuat dan diubah (dengan path).
2. Lokasi asset production dan alasan memilih lokasi itu.
3. Asumsi yang kamu ambil.
4. Hal yang belum bisa dikerjakan atau perlu dari saya, misalnya: gambar versi mobile, logo versi putih, URL tujuan tiap slide, dan isi submenu.
5. Hasil checklist di bagian 8 (lulus atau tidak, beserta catatannya).

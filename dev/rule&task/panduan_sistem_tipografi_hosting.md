# RuleFont: Sistem Tipografi Landing Page Hosting (Anti-AI Slop)

Dokumen ini adalah panduan standar tipografi untuk proyek **Next.js + TailwindCSS** bisnis *hosting* Anda. Tujuannya adalah menciptakan identitas visual yang **ramping, presisi tinggi, elegan, dan premium**, serta menjauhi kesan generik bawaan AI (*Inter*, *Poppins*, *Space Grotesk*).

---

## 1. Pemilihan & Hierarki Font

Kita menggunakan sistem **3-Font Architecture** untuk memisahkan antara kekuatan *branding*, keterbacaan informasi, dan presisi data teknis:

1. **Display / Heading (`font-display`)**: **Instrument Sans**
   * **Alasan:** Proporsi huruf yang sedikit tinggi (*condensed*), tajam, modern, dan memiliki ritme editorial yang mewah saat diberi ukuran besar.
2. **Body / UI (`font-sans`)**: **Plus Jakarta Sans**
   * **Alasan:** Ramping, bersih, sangat mudah dibaca pada paragraf panjang maupun kartu fitur, dengan sentuhan geometris modern.
3. **Technical / Monospace (`font-mono`)**: **JetBrains Mono**
   * **Alasan:** Wajib untuk bisnis *hosting*. Memberikan kesan infrastruktur teknis yang solid untuk menampilkan angka harga, spesifikasi server (RAM, NVMe, vCPU), *latency*, dan *uptime*.

---

## 2. Implementasi di Next.js (`app/layout.tsx`)

Gunakan `next/font/google` untuk optimasi performa maksimal (*zero layout shift*) dan integrasikan ke dalam CSS Variables.

```tsx
import { Instrument_Sans, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${instrumentSans.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-zinc-950 text-zinc-100 selection:bg-emerald-500/30 selection:text-emerald-200">
        {children}
      </body>
    </html>
  );
}
```

---

## 3. Konfigurasi TailwindCSS

Sesuaikan konfigurasi berdasarkan versi TailwindCSS yang Anda gunakan:

### Jika menggunakan Tailwind v4 (`app/globals.css`)
```css
@import "tailwindcss";

@theme {
  --font-display: var(--font-display), system-ui, sans-serif;
  --font-sans: var(--font-sans), system-ui, sans-serif;
  --font-mono: var(--font-mono), monospace;
}
```

### Jika menggunakan Tailwind v3 (`tailwind.config.ts`)
```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
```

---

## 4. Aturan Skala & Styling Komponen

Untuk mempertahankan kesan **ramping dan mahal**, ikuti aturan kelas Tailwind berikut secara ketat:

| Elemen | Font | Ukuran (Desktop / Mobile) | Ketebalan (*Weight*) | Tracking & Leading | Contoh Penggunaan |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Title (`h1`)** | `font-display` | `text-4xl md:text-6xl` | `font-medium` (500) | `tracking-[-0.03em] leading-[1.08]` | *Infrastruktur Cloud Tanpa Kompromi.* |
| **Section Title (`h2`)** | `font-display` | `text-3xl md:text-4xl` | `font-medium` (500) | `tracking-[-0.025em] leading-[1.15]` | *Arsitektur NVMe Generasi Terbaru* |
| **Card Title (`h3`)** | `font-display` | `text-xl md:text-2xl` | `font-medium` (500) | `tracking-[-0.015em] leading-[1.3]` | *Cloud VPS Enterprise* |
| **Body Lead** | `font-sans` | `text-base md:text-lg` | `font-normal` (400) | `leading-relaxed` | Sub-judul di bawah Hero Title. |
| **Body Default** | `font-sans` | `text-sm md:text-base` | `font-normal` (400) | `leading-relaxed` | Deskripsi fitur & FAQ. |
| **Badge / Eyebrow** | `font-mono` | `text-xs` | `font-medium` (500) | `uppercase tracking-[0.12em]` | `99.99% SLA UPTIME` |
| **Harga & Specs** | `font-mono` | `text-2xl` / `text-sm` | `font-medium` (500) | `tabular-nums tracking-tight` | `Rp 149.000/bln` atau `16 GB DDR5` |

---

## 5. Golden Rules (Wajib Dipatuhi)

1. **Larangan Keras `font-bold` (700) pada Judul:**
   * Hindari penggunaan `font-bold` atau `font-extrabold` untuk `h1` dan `h2`. Ketebalan `font-medium` (500) atau maksimal `font-semibold` (600) pada *Instrument Sans* adalah kunci utama tampilan yang ramping dan mewah.
2. **Wajib `tabular-nums` untuk Angka:**
   * Selalu tambahkan kelas `tabular-nums` pada komponen harga, perbandingan paket, persentase *uptime*, dan kecepatan jaringan agar seluruh digit memiliki lebar yang sama dan sejajar sempurna.
3. **Kontras Warna Teks (Hierarki Visual):**
   * **Mode Gelap (Dark Mode - Disarankan untuk Hosting):**
     * Judul Utama: `text-zinc-50` (Jangan `#FFFFFF` murni agar tidak menyilaukan)
     * Paragraf / Deskripsi: `text-zinc-400`
     * Teks Sekunder / *Footer*: `text-zinc-500`
   * **Mode Terang (Light Mode):**
     * Judul Utama: `text-zinc-950`
     * Paragraf / Deskripsi: `text-zinc-600`
     * Teks Sekunder: `text-zinc-500`
4. **Batas Lebar Paragraf (`max-w-prose`):**
   * Batasi lebar paragraf deskripsi maksimal `max-w-2xl` (`65ch`) agar mata pengunjung tidak lelah saat membaca penjelasan teknis.
5. **Penggunaan `font-mono` Secara Strategis:**
   * Jangan gunakan *monospace* untuk kalimat panjang. Gunakan hanya untuk **label kecil (badge)** di atas judul, **angka harga**, **spesifikasi hardware**, dan **lokasi data center** (misal: `CGK-01 • JAKARTA`).
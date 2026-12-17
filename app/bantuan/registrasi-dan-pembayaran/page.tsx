import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServicePageHeader } from "@/components/sections/services/ServicePageHeader";

export const metadata: Metadata = {
  title: "Registrasi dan Pembayaran – NamaHosting",
  description:
    "Panduan lengkap cara berlangganan hosting dan registrasi domain melalui e-mail maupun kunjungan langsung ke kantor NamaHosting, beserta metode pembayaran dan aktivasi.",
};

interface GuideBlockProps {
  id: string;
  eyebrow: string;
  title: string;
  emailSubject: string;
  emailSteps: string[];
  formItems: string[];
}

function GuideBlock({
  id,
  eyebrow,
  title,
  emailSubject,
  emailSteps,
  formItems,
}: GuideBlockProps) {
  return (
    <section id={id} className="scroll-mt-24">
      <SectionHeader eyebrow={eyebrow} title={title} className="mb-6" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Melalui E-mail */}
        <div className="rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
            Registrasi Melalui E-mail
          </span>
          <h3 className="m-0 mt-2 font-display text-xl font-medium text-[#1E3452]">
            Pendaftaran Online via E-mail
          </h3>

          <ol className="m-0 mt-4 flex flex-col gap-2.5 pl-5 text-sm leading-relaxed text-[#4A5B7F] list-decimal">
            {emailSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
            <li>
              Formulir pendaftaran:
              <ul className="mt-1.5 flex flex-col gap-1 pl-4 list-disc font-medium text-[#1E3452]">
                {formItems.map((form) => (
                  <li key={form}>{form}</li>
                ))}
              </ul>
            </li>
            <li>Isi formulir dan siapkan data yang dibutuhkan.</li>
            <li>
              Tulis email dengan subject{" "}
              <span className="font-mono font-semibold text-[#1E3452]">
                &quot;{emailSubject}&quot;
              </span>
              .
            </li>
            <li>Lampirkan formulir dan data yang dibutuhkan pada email.</li>
            <li>
              Kirim email ke{" "}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-semibold text-[#D91F26] hover:underline"
              >
                {SITE_CONFIG.contact.email}
              </a>
              .
            </li>
            <li>Selanjutnya, tunggu informasi dari Admin Namahosting.</li>
          </ol>
        </div>

        {/* Kunjungi Kantor Kami */}
        <div className="rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
            Atau Kunjungi Kantor Kami
          </span>
          <h3 className="m-0 mt-2 font-display text-xl font-medium text-[#1E3452]">
            Pendaftaran Langsung di Kantor
          </h3>

          <p className="m-0 mt-3 text-sm leading-relaxed text-[#4A5B7F]">
            Silahkan mengunjungi alamat kantor kami di:
            <br />
            <strong className="text-[#1E3452]">
              Paskal Hyper Square Blok C39-41
            </strong>
            <br />
            Jl. H. O. S. Tjokroaminoto No. 25 - 27 Bandung
          </p>

          <ul className="m-0 mt-4 flex flex-col gap-2 pl-5 text-sm leading-relaxed text-[#4A5B7F] list-disc">
            <li>
              Pastikan nama domain Anda sudah tersedia dan siap untuk
              diregistrasikan.
            </li>
            <li>Mengisi form registrasi dengan lengkap.</li>
            <li>Selanjutnya, tunggu informasi dari Admin Namahosting.</li>
          </ul>
        </div>

        {/* Pembayaran & Aktivasi */}
        <div className="lg:col-span-2 grid grid-cols-1 gap-6 md:grid-cols-2 rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
              Pembayaran
            </span>
            <h3 className="m-0 mt-2 font-display text-lg font-medium text-[#1E3452]">
              Metode Pembayaran
            </h3>
            <p className="m-0 mt-2 text-sm leading-relaxed text-[#4A5B7F]">
              Melakukan pembayaran dengan cara Tunai, Kartu Kredit atau Kartu
              Debit.
            </p>
          </div>

          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
              Aktivasi
            </span>
            <h3 className="m-0 mt-2 font-display text-lg font-medium text-[#1E3452]">
              Proses Aktivasi
            </h3>
            <p className="m-0 mt-2 text-sm leading-relaxed text-[#4A5B7F]">
              Aktivasi maksimal 1 x 24 jam, akan di konfirmasi melalui e-mail
              atau telepon.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function RegistrasiDanPembayaranPage() {
  return (
    <>
      <ServicePageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Bantuan" },
          { label: "Registrasi dan Pembayaran" },
        ]}
        eyebrow="BANTUAN"
        title="Registrasi dan Pembayaran"
        description="Panduan langkah pendaftaran layanan hosting dan domain di NamaHosting, metode pembayaran yang tersedia, serta estimasi waktu aktivasi."
      />

      <div className="py-12 lg:py-16">
        <Container className="flex flex-col gap-14">
          <GuideBlock
            id="berlangganan-hosting"
            eyebrow="PANDUAN HOSTING"
            title="Cara Berlangganan Hosting"
            emailSubject="Daftar Hosting"
            emailSteps={[
              "Pilih hosting sesuai kebutuhan Anda.",
              "Pastikan nama domain Anda sudah tersedia dan siap untuk diregistrasikan.",
            ]}
            formItems={["Formulir Pendaftaran Hosting (unduh / minta via Admin)"]}
          />

          <GuideBlock
            id="registrasi-domain"
            eyebrow="PANDUAN DOMAIN"
            title="Cara Registrasi Domain"
            emailSubject="Daftar Domain"
            emailSteps={[
              "Pastikan nama domain Anda sudah tersedia dan siap untuk diregistrasikan.",
            ]}
            formItems={[
              "Formulir Pendaftaran TLD Indonesia",
              "Formulir Pendaftaran TLD Internasional",
            ]}
          />
        </Container>
      </div>
    </>
  );
}

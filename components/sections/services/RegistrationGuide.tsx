import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface RegistrationGuideProps {
  includeEmailMethod?: boolean;
  officeBlock?: string;
  ppnText?: string;
  domainCheckNote?: string;
}

export function RegistrationGuide({
  includeEmailMethod = true,
  officeBlock = "Paskal Hyper Square Blok C39-41",
  ppnText = "Harga yang tercantum belum termasuk PPN.",
  domainCheckNote = "Pastikan nama domain Anda sudah tersedia dan siap untuk diregistrasikan",
}: RegistrationGuideProps) {
  return (
    <section className="border-t border-[#E3E9F4] bg-white py-12 lg:py-16">
      <Container>
        <SectionHeader
          eyebrow="PROSEDUR"
          title="Cara Registrasi"
          className="mb-8"
        />

        <div
          className={`grid grid-cols-1 gap-6 ${
            includeEmailMethod ? "lg:grid-cols-2" : "lg:grid-cols-3"
          }`}
        >
          {includeEmailMethod && (
            <div className="rounded-[20px] border border-[#E3E9F4] bg-[#F5F8FD] p-6 sm:p-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
                Melalui E-mail
              </span>
              <h3 className="m-0 mt-2 font-display text-xl font-medium text-[#1E3452]">
                Registrasi Online via E-mail
              </h3>
              <ol className="m-0 mt-4 flex flex-col gap-2.5 pl-5 text-sm leading-relaxed text-[#4A5B7F] list-decimal">
                <li>{domainCheckNote}.</li>
                <li>
                  Download formulir pendaftaran:
                  <ul className="mt-1.5 flex flex-col gap-1 pl-4 list-disc text-[#1E3452] font-medium">
                    <li>Formulir Pendaftaran TLD Indonesia</li>
                    <li>Formulir Pendaftaran TLD Internasional</li>
                  </ul>
                </li>
                <li>Isi formulir dan siapkan data yang dibutuhkan.</li>
                <li>
                  Tulis email dengan subject{" "}
                  <span className="font-mono font-semibold text-[#1E3452]">
                    &quot;Daftar Domain&quot;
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
          )}

          <div className="rounded-[20px] border border-[#E3E9F4] bg-[#F5F8FD] p-6 sm:p-7">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
              {includeEmailMethod ? "Atau Kunjungi Kantor Kami" : "Registrasi"}
            </span>
            <h3 className="m-0 mt-2 font-display text-xl font-medium text-[#1E3452]">
              Kunjungi Kantor Kami
            </h3>
            <p className="m-0 mt-3 text-sm leading-relaxed text-[#4A5B7F]">
              Silahkan mengunjungi alamat kantor kami di:
              <br />
              <strong className="text-[#1E3452]">{officeBlock}</strong>
              <br />
              Jl. H. O. S. Tjokroaminoto No. 25 - 27 Bandung
            </p>
            <ul className="m-0 mt-4 flex flex-col gap-2 pl-5 text-sm leading-relaxed text-[#4A5B7F] list-disc">
              <li>{domainCheckNote}.</li>
              <li>Mengisi form registrasi dengan lengkap.</li>
              {includeEmailMethod && (
                <li>Selanjutnya, tunggu informasi dari Admin Namahosting.</li>
              )}
            </ul>
          </div>

          <div
            className={`rounded-[20px] border border-[#E3E9F4] bg-[#F5F8FD] p-6 sm:p-7 ${
              includeEmailMethod ? "lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6" : "lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6"
            }`}
          >
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
                Pembayaran
              </span>
              <h3 className="m-0 mt-2 font-display text-lg font-medium text-[#1E3452]">
                Metode Pembayaran
              </h3>
              <p className="m-0 mt-2 text-sm leading-relaxed text-[#4A5B7F]">
                Melakukan pembayaran dengan cara Tunai, Kartu Kredit atau Kartu
                Debit. {ppnText}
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
      </Container>
    </section>
  );
}

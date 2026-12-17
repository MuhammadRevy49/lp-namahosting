import type { Metadata } from "next";
import { COLOCATION_DATA } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { ServicePageHeader } from "@/components/sections/services/ServicePageHeader";
import { RegistrationGuide } from "@/components/sections/services/RegistrationGuide";

export const metadata: Metadata = {
  title: "Colocation Service – NamaHosting",
  description: COLOCATION_DATA.description,
};

export default function ColocationPage() {
  const waHref = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
    "Halo NamaHosting, saya ingin menanyakan detail layanan Colocation Service."
  )}`;

  return (
    <>
      <ServicePageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Layanan", href: "/#layanan" },
          { label: "Colocation" },
        ]}
        eyebrow="DATA CENTER"
        title={COLOCATION_DATA.title}
        description={COLOCATION_DATA.description}
      />

      <section className="py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
                Spesifikasi
              </span>
              <h2 className="m-0 mt-2 mb-4 font-display text-2xl font-medium text-[#1E3452]">
                Standar Infrastruktur
              </h2>
              <ul className="m-0 flex flex-col gap-2.5 pl-5 text-sm leading-relaxed text-[#4A5B7F] list-disc">
                {COLOCATION_DATA.specs.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
                Fasilitas
              </span>
              <h2 className="m-0 mt-2 mb-4 font-display text-2xl font-medium text-[#1E3452]">
                Dukungan Data Center
              </h2>
              <ul className="m-0 flex flex-col gap-2.5 pl-5 text-sm leading-relaxed text-[#4A5B7F] list-disc">
                {COLOCATION_DATA.facilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-12 lg:pb-16">
        <Container>
          <SectionHeader
            eyebrow="TARIF LAYANAN"
            title="Harga Colocation"
            description={`Biaya Registrasi: ${COLOCATION_DATA.registrationFee}`}
            className="mb-8"
          />

          <div className="rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E3E9F4] font-mono text-xs uppercase tracking-wider text-[#6B7E9F]">
                    <th className="py-3 pr-4">Dimensi</th>
                    <th className="py-3 px-4">Kapasitas Listrik</th>
                    <th className="py-3 px-4">Soket Listrik</th>
                    <th className="py-3 pl-4">Bulanan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E9F4]">
                  {COLOCATION_DATA.pricingRows.map((row) => (
                    <tr key={row.dimension}>
                      <td className="py-3.5 pr-4 font-display font-semibold text-[#1E3452]">
                        {row.dimension}
                      </td>
                      <td className="py-3.5 px-4 text-[#4A5B7F]">
                        {row.powerCapacity}
                      </td>
                      <td className="py-3.5 px-4 text-[#4A5B7F]">
                        {row.powerSocket}
                      </td>
                      <td className="py-3.5 pl-4 text-[#4A5B7F]">
                        {row.monthlyNote}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E3E9F4] pt-5">
              <p className="m-0 text-xs text-[#6B7E9F]">
                Harga yang tercantum sudah termasuk PPN.
              </p>
              <Button href={waHref} variant="primary" size="md">
                Hubungi Customer Service
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <RegistrationGuide
        includeEmailMethod={false}
        officeBlock="Paskal Hyper Square Blok C39-41"
        ppnText="Harga yang tercantum sudah termasuk PPN."
        domainCheckNote="Pastikan nama domain Anda sudah tersedia dan siap untuk di registrasi ke webhosting"
      />

      <section className="py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8">
              <h2 className="m-0 mb-4 font-display text-2xl font-medium text-[#1E3452]">
                Keterangan
              </h2>
              <ul className="m-0 flex flex-col gap-2.5 pl-5 text-sm leading-relaxed text-[#4A5B7F] list-disc">
                {COLOCATION_DATA.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8">
              <h2 className="m-0 mb-4 font-display text-2xl font-medium text-[#1E3452]">
                Syarat dan Peraturan Berlangganan
              </h2>
              <ul className="m-0 flex flex-col gap-2.5 pl-5 text-sm leading-relaxed text-[#4A5B7F] list-disc">
                {COLOCATION_DATA.terms.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

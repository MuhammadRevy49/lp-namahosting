import type { Metadata } from "next";
import { VPS_DATA } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { ServicePageHeader } from "@/components/sections/services/ServicePageHeader";
import { RegistrationGuide } from "@/components/sections/services/RegistrationGuide";

export const metadata: Metadata = {
  title: "Virtual Private Server (VPS) – NamaHosting",
  description: VPS_DATA.description,
};

export default function VpsPage() {
  const waHref = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
    "Halo NamaHosting, saya tertarik berlangganan layanan Virtual Private Server (VPS)."
  )}`;

  return (
    <>
      <ServicePageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Layanan", href: "/#layanan" },
          { label: "VPS" },
        ]}
        eyebrow="DEDICATED RESOURCE"
        title={VPS_DATA.title}
        description={VPS_DATA.description}
      />

      <section className="py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
                Keunggulan
              </span>
              <h2 className="m-0 mt-2 mb-4 font-display text-xl font-medium text-[#1E3452]">
                Infrastruktur Andal
              </h2>
              <ul className="m-0 flex flex-col gap-2.5 pl-4 text-sm leading-relaxed text-[#4A5B7F] list-disc">
                {VPS_DATA.advantages.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
                Spesifikasi
              </span>
              <h2 className="m-0 mt-2 mb-4 font-display text-xl font-medium text-[#1E3452]">
                Resource VPS
              </h2>
              <ul className="m-0 flex flex-col gap-2.5 pl-4 text-sm leading-relaxed text-[#4A5B7F] list-disc">
                {VPS_DATA.specs.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="mt-6 border-t border-[#E3E9F4] pt-5">
                <h3 className="m-0 mb-3 font-display text-base font-medium text-[#1E3452]">
                  Fasilitas
                </h3>
                <ul className="m-0 flex flex-col gap-2 pl-4 text-sm text-[#4A5B7F] list-disc">
                  {VPS_DATA.facilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[20px] border border-[#D91F26] bg-white p-6 sm:p-7 shadow-lg shadow-[#D91F26]/10">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
                  Harga VPS
                </span>
                <h2 className="m-0 mt-2 mb-5 font-display text-xl font-medium text-[#1E3452]">
                  Rincian Biaya
                </h2>

                <div className="divide-y divide-[#E3E9F4] rounded-[14px] border border-[#E3E9F4] bg-[#F5F8FD]">
                  {VPS_DATA.pricing.map((row) => (
                    <div
                      key={row.type}
                      className="flex items-center justify-between px-4 py-3.5 text-sm"
                    >
                      <span className="font-medium text-[#4A5B7F]">
                        {row.type}
                      </span>
                      <span className="font-display text-lg font-semibold text-[#1E3452]">
                        {row.price}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="m-0 mt-4 text-xs leading-relaxed text-[#6B7E9F]">
                  Harga yang tercantum sudah termasuk PPN.
                </p>
              </div>

              <Button
                href={waHref}
                variant="primary"
                size="md"
                className="mt-6 w-full"
              >
                Pesan VPS Sekarang
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <RegistrationGuide
        includeEmailMethod={false}
        officeBlock="Paskal Hyper Square Blok C39-40"
        ppnText="Harga yang tercantum sudah termasuk PPN."
        domainCheckNote="Melengkapi formulir aplikasi berlangganan layanan VPS"
      />

      <section className="py-12 lg:py-16">
        <Container>
          <SectionHeader
            eyebrow="KETENTUAN"
            title="Syarat dan Peraturan Berlangganan"
            className="mb-6"
          />
          <div className="rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8">
            <ul className="m-0 flex flex-col gap-3 pl-5 text-sm leading-relaxed text-[#4A5B7F] list-disc">
              {VPS_DATA.terms.map((term) => (
                <li key={term}>{term}</li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}

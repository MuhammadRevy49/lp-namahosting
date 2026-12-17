import type { Metadata } from "next";
import Image from "next/image";
import { PROMO_AI_ID_DATA } from "@/data/promo";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { ServicePageHeader } from "@/components/sections/services/ServicePageHeader";
import { DomainCheckerBox } from "@/components/sections/services/DomainCheckerBox";

export const metadata: Metadata = {
  title: "Promo Launching Domain .AI.ID – NamaHosting",
  description: PROMO_AI_ID_DATA.description,
};

export default function PromoLaunchingAiIdPage() {
  const waHref = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
    "Halo NamaHosting, saya ingin klaim Promo Launching Domain .ai.id (Rp79.000)."
  )}`;

  return (
    <>
      <ServicePageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Promo", href: "/#promo" },
          { label: "Launching .AI.ID" },
        ]}
        eyebrow="PROMO PELUNCURAN"
        title={PROMO_AI_ID_DATA.title}
        subtitle={PROMO_AI_ID_DATA.subtitle}
        description={PROMO_AI_ID_DATA.description}
      />

      <section className="pt-10 pb-4">
        <Container>
          <div className="overflow-hidden rounded-[20px] border border-[#E3E9F4] bg-white shadow-sm">
            <Image
              src={PROMO_AI_ID_DATA.bannerImage}
              alt={PROMO_AI_ID_DATA.bannerAlt}
              width={1920}
              height={615}
              priority
              className="w-full h-auto object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="py-12 lg:py-16">
        <Container>
          <SectionHeader
            eyebrow="KEUNGGULAN"
            title={PROMO_AI_ID_DATA.whyTitle}
            description={PROMO_AI_ID_DATA.whyDescription}
            className="mb-8"
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {PROMO_AI_ID_DATA.whyItems.map((item) => (
              <div
                key={item.title}
                className="rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8"
              >
                <h3 className="m-0 font-display text-xl font-medium text-[#1E3452]">
                  {item.title}
                </h3>
                <p className="m-0 mt-2.5 text-sm sm:text-base leading-relaxed text-[#4A5B7F]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-12 lg:pb-16">
        <Container>
          <SectionHeader
            eyebrow="PENGGUNA IDEAL"
            title={PROMO_AI_ID_DATA.targetTitle}
            description={PROMO_AI_ID_DATA.targetDescription}
            className="mb-8"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PROMO_AI_ID_DATA.targetItems.map((item) => (
              <div
                key={item.title}
                className="rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-7"
              >
                <h3 className="m-0 font-display text-lg sm:text-xl font-medium text-[#1E3452]">
                  {item.title}
                </h3>
                <p className="m-0 mt-2.5 text-sm leading-relaxed text-[#4A5B7F]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-12 lg:pb-16">
        <Container>
          <div className="rounded-[20px] border border-[#D91F26] bg-white p-6 sm:p-8 shadow-lg shadow-[#D91F26]/10">
            <SectionHeader
              eyebrow="PENAWARAN TERBATAS"
              title={PROMO_AI_ID_DATA.offer.title}
              description={PROMO_AI_ID_DATA.offer.description}
              className="mb-6"
            />

            <div className="overflow-x-auto rounded-[14px] border border-[#E3E9F4] bg-[#F5F8FD]">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E3E9F4] font-mono text-xs uppercase tracking-wider text-[#6B7E9F]">
                    <th className="py-3.5 px-5">Layanan</th>
                    <th className="py-3.5 px-5">Harga Normal</th>
                    <th className="py-3.5 px-5">Harga Promo</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-4 px-5 font-display text-base font-semibold text-[#1E3452]">
                      {PROMO_AI_ID_DATA.offer.serviceName}
                    </td>
                    <td className="py-4 px-5 text-[#6B7E9F] line-through">
                      {PROMO_AI_ID_DATA.offer.normalPrice}
                    </td>
                    <td className="py-4 px-5 font-display text-2xl font-semibold text-[#D91F26]">
                      {PROMO_AI_ID_DATA.offer.promoPrice}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end">
              <div>
                <h3 className="m-0 mb-3 font-display text-base font-semibold text-[#1E3452]">
                  Syarat &amp; Ketentuan:
                </h3>
                <ul className="m-0 flex flex-col gap-2 pl-5 text-sm text-[#4A5B7F] list-disc">
                  {PROMO_AI_ID_DATA.offer.terms.map((term) => (
                    <li key={term}>{term}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col items-start lg:items-end gap-4">
                <p className="m-0 text-sm leading-relaxed text-[#4A5B7F] lg:text-right">
                  {PROMO_AI_ID_DATA.offer.closingNote}
                </p>
                <Button href={waHref} variant="primary" size="lg">
                  Amankan Domain .ai.id Sekarang
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-12 lg:pb-16">
        <Container>
          <DomainCheckerBox
            heading="Cek Ketersediaan Domain .ai.id Anda"
            placeholder="brandaianda"
            extensions={[".ai.id", ".id", ".co.id", ".com"]}
          />
        </Container>
      </section>
    </>
  );
}

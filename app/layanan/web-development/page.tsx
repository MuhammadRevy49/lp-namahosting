import type { Metadata } from "next";
import { WEB_DEVELOPMENT_DATA } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { ServicePageHeader } from "@/components/sections/services/ServicePageHeader";
import { AdvantagesGrid } from "@/components/sections/services/AdvantagesGrid";

export const metadata: Metadata = {
  title: "Web Development – NamaHosting",
  description: WEB_DEVELOPMENT_DATA.description,
};

export default function WebDevelopmentPage() {
  const waHref = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
    "Halo NamaHosting, saya ingin berkonsultasi mengenai jasa Web Development."
  )}`;

  return (
    <>
      <ServicePageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Layanan", href: "/#layanan" },
          { label: "Web Development" },
        ]}
        eyebrow="WEB DEVELOPMENT"
        title={WEB_DEVELOPMENT_DATA.title}
        description={WEB_DEVELOPMENT_DATA.description}
      />

      <AdvantagesGrid
        eyebrow="KEUNGGULAN"
        title="Keunggulan Layanan Kami"
        items={WEB_DEVELOPMENT_DATA.advantages}
        columns={5}
      />

      <section className="pb-12 lg:pb-16">
        <Container>
          <SectionHeader
            eyebrow="PORTOFOLIO"
            title="Website"
            description={WEB_DEVELOPMENT_DATA.portfolioNote}
            className="mb-8"
          />

          <div className="rounded-[20px] border border-[#E3E9F4] bg-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="m-0 font-display text-xl sm:text-2xl font-medium text-[#1E3452]">
                Siap Membangun Website Tailor-Made untuk Bisnis Anda?
              </h3>
              <p className="m-0 mt-2.5 text-sm sm:text-base leading-relaxed text-[#4A5B7F]">
                Diskusikan kebutuhan E-commerce, sistem database, On-line
                Shopping, ERP, atau website perusahaan Anda bersama tim desainer
                dan programmer kami.
              </p>
            </div>

            <Button href={waHref} variant="primary" size="md" className="shrink-0">
              Konsultasi Proyek
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { PROMO_UMKM_DATA } from "@/data/promo";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ServicePageHeader } from "@/components/sections/services/ServicePageHeader";
import { AdvantagesGrid } from "@/components/sections/services/AdvantagesGrid";
import { DomainCheckerBox } from "@/components/sections/services/DomainCheckerBox";

export const metadata: Metadata = {
  title: "Saatnya UMKM Naik Kelas! – NamaHosting",
  description: PROMO_UMKM_DATA.description,
};

export default function PromoUmkmNaikKelasPage() {
  const waHref = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
    "Halo NamaHosting, saya ingin klaim Promo UMKM Naik Kelas (Amankan Domain & Hosting Gratis)."
  )}`;

  return (
    <>
      <ServicePageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Promo", href: "/#promo" },
          { label: "UMKM Naik Kelas!" },
        ]}
        eyebrow="PROMO PAHLAWAN DIGITAL"
        title={PROMO_UMKM_DATA.title}
        subtitle={PROMO_UMKM_DATA.subtitle}
        description={PROMO_UMKM_DATA.description}
      />

      <section className="pt-10 pb-4">
        <Container>
          <div className="overflow-hidden rounded-[20px] border border-[#E3E9F4] bg-white shadow-sm">
            <Image
              src={PROMO_UMKM_DATA.bannerImage}
              alt={PROMO_UMKM_DATA.bannerAlt}
              width={1920}
              height={615}
              priority
              className="w-full h-auto object-cover"
            />
          </div>
        </Container>
      </section>

      <AdvantagesGrid
        eyebrow="PENTINGNYA WEBSITE"
        title={PROMO_UMKM_DATA.whyWebsiteTitle}
        items={PROMO_UMKM_DATA.whyWebsiteItems}
        columns={3}
      />

      <AdvantagesGrid
        eyebrow="BENEFIT PROMO"
        title={PROMO_UMKM_DATA.benefitsTitle}
        items={PROMO_UMKM_DATA.benefitsItems}
        columns={3}
      />

      <section className="pb-12 lg:pb-16">
        <Container>
          <DomainCheckerBox
            heading="Cari Nama Domain untuk Bisnis UMKM Anda"
            placeholder="namausahaanda"
            extensions={[
              ".com",
              ".id",
              ".co.id",
              ".biz.id",
              ".my.id",
              ".web.id",
              ".ai.id",
            ]}
          />
        </Container>
      </section>

      <section className="pb-12 lg:pb-16">
        <Container>
          <div className="rounded-[20px] border border-[#D91F26]/20 bg-white p-8 sm:p-10 text-center">
            <h2 className="m-0 font-display text-2xl sm:text-3xl font-medium text-[#1E3452]">
              {PROMO_UMKM_DATA.ctaBlock.title}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#4A5B7F]">
              {PROMO_UMKM_DATA.ctaBlock.description}
            </p>
            <p className="m-0 mt-3 font-display text-base sm:text-lg font-medium text-[#D91F26]">
              {PROMO_UMKM_DATA.ctaBlock.highlight}
            </p>
            <div className="mt-6">
              <Button href={waHref} variant="primary" size="lg">
                {PROMO_UMKM_DATA.ctaBlock.buttonLabel}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

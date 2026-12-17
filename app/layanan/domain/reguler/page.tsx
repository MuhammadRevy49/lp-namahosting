import type { Metadata } from "next";
import { DOMAIN_REGULER_DATA } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { ShoppingCartIcon } from "@/components/ui/Icons";
import { ServicePageHeader } from "@/components/sections/services/ServicePageHeader";
import { DomainCheckerBox } from "@/components/sections/services/DomainCheckerBox";
import { RegistrationGuide } from "@/components/sections/services/RegistrationGuide";

export const metadata: Metadata = {
  title: "Domain Reguler – NamaHosting",
  description: DOMAIN_REGULER_DATA.description,
};

export default function DomainRegulerPage() {
  return (
    <>
      <ServicePageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Layanan", href: "/#layanan" },
          { label: "Domain Reguler" },
        ]}
        eyebrow="DOMAIN NAME"
        title={DOMAIN_REGULER_DATA.title}
        description={DOMAIN_REGULER_DATA.description}
      />

      <section className="py-10 lg:py-12">
        <Container>
          <DomainCheckerBox
            heading={DOMAIN_REGULER_DATA.checkerHeading}
            placeholder="namadomainfavorit"
            extensions={DOMAIN_REGULER_DATA.defaultExtensions}
          />
        </Container>
      </section>

      <section className="pb-12 lg:pb-16">
        <Container>
          <SectionHeader
            eyebrow="DAFTAR HARGA"
            title="Pilihan Ekstensi Domain"
            className="mb-8"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DOMAIN_REGULER_DATA.cards.map((card) => {
              const waHref = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
                `Halo NamaHosting, saya ingin membeli domain ${card.extension} (${card.price} ${card.period}).`
              )}`;

              return (
                <div
                  key={card.extension}
                  className="flex flex-col justify-between rounded-[20px] border border-[#E3E9F4] bg-white p-6 transition-all duration-200 hover:shadow-lg hover:shadow-[#1E3452]/5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="m-0 font-display text-2xl font-semibold text-[#1E3452]">
                        {card.extension}
                      </h3>
                      {card.badge && (
                        <span
                          className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${
                            card.badge === "PROMO"
                              ? "bg-[#D91F26] text-white"
                              : "bg-[#FDEBEC] text-[#D91F26]"
                          }`}
                        >
                          {card.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-5">
                      {card.pricePrefix && (
                        <span className="block text-xs font-medium text-[#6B7E9F]">
                          {card.pricePrefix}
                        </span>
                      )}
                      <div className="font-display text-2xl font-semibold text-[#1E3452]">
                        {card.price}
                      </div>
                      <span className="text-xs text-[#6B7E9F]">
                        {card.period}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-[#E3E9F4] pt-4 flex flex-col gap-4">
                    <p className="m-0 font-mono text-xs text-[#6B7E9F]">
                      {card.example}
                    </p>
                    <Button
                      href={waHref}
                      variant="primary"
                      size="sm"
                      className="w-full"
                    >
                      <ShoppingCartIcon className="h-4 w-4 shrink-0" />
                      <span>Beli Sekarang</span>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <RegistrationGuide
        includeEmailMethod
        officeBlock="Paskal Hyper Square Blok C39-41"
        ppnText="Harga yang tercantum belum termasuk PPN."
      />
    </>
  );
}

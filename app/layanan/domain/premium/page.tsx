import type { Metadata } from "next";
import { DOMAIN_PREMIUM_DATA } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { HelpCircleIcon, ShoppingCartIcon } from "@/components/ui/Icons";
import { ServicePageHeader } from "@/components/sections/services/ServicePageHeader";
import { AdvantagesGrid } from "@/components/sections/services/AdvantagesGrid";
import { DomainCheckerBox } from "@/components/sections/services/DomainCheckerBox";
import { RegistrationGuide } from "@/components/sections/services/RegistrationGuide";

export const metadata: Metadata = {
  title: "Domain Premium – NamaHosting",
  description: DOMAIN_PREMIUM_DATA.description,
};

export default function DomainPremiumPage() {
  return (
    <>
      <ServicePageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Layanan", href: "/#layanan" },
          { label: "Domain Premium" },
        ]}
        eyebrow="DOMAIN NAME"
        title={DOMAIN_PREMIUM_DATA.title}
        description={DOMAIN_PREMIUM_DATA.description}
      />

      <AdvantagesGrid
        eyebrow="KEUNGGULAN"
        title="Apa Kelebihannya?"
        items={DOMAIN_PREMIUM_DATA.advantages}
        columns={3}
      />

      <section className="pb-12 lg:pb-16">
        <Container>
          <SectionHeader
            eyebrow="KOLEKSI PREMIUM"
            title="Beberapa Pilihan Domain Premium"
            className="mb-8"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {DOMAIN_PREMIUM_DATA.featuredDomains.map((item) => {
              const waHref = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
                `Halo NamaHosting, saya tertarik membeli domain premium ${item.domain}.`
              )}`;

              return (
                <div
                  key={item.domain}
                  className="flex flex-col justify-between gap-4 rounded-[20px] border border-[#E3E9F4] bg-white p-6"
                >
                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#D91F26]">
                      Premium
                    </span>
                    <h3 className="m-0 mt-1.5 font-display text-xl font-semibold text-[#1E3452]">
                      {item.domain}
                    </h3>
                  </div>

                  <Button href={waHref} variant="primary" size="sm" className="w-full">
                    <ShoppingCartIcon className="h-4 w-4 shrink-0" />
                    <span>Beli Sekarang</span>
                  </Button>
                </div>
              );
            })}
          </div>

          <p className="m-0 mt-4 text-xs font-medium text-[#6B7E9F]">
            {DOMAIN_PREMIUM_DATA.ppnNote}
          </p>
        </Container>
      </section>

      <section className="pb-12 lg:pb-16">
        <Container>
          <DomainCheckerBox
            heading={DOMAIN_PREMIUM_DATA.checkerHeading}
            placeholder="namadomainpremium"
            extensions={DOMAIN_PREMIUM_DATA.checkerExtensions}
          />
        </Container>
      </section>

      <section className="pb-12 lg:pb-16">
        <Container>
          <SectionHeader
            eyebrow="EDISI TERBATAS"
            title={DOMAIN_PREMIUM_DATA.limitedSection.title}
            description={DOMAIN_PREMIUM_DATA.limitedSection.description}
            className="mb-8"
          />

          <div className="rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8">
            <h3 className="m-0 mb-4 font-display text-xl font-medium text-[#1E3452]">
              {DOMAIN_PREMIUM_DATA.limitedSection.twoCharTitle}
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E3E9F4] text-xs font-mono uppercase tracking-wider text-[#6B7E9F]">
                    <th className="py-3 pr-4">SLD</th>
                    <th className="py-3 px-4">Harga</th>
                    <th className="py-3 pl-4">Keterangan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E9F4]">
                  {DOMAIN_PREMIUM_DATA.limitedSection.twoCharRows.map((row) => (
                    <tr key={row.sld}>
                      <td className="py-3 pr-4 font-mono font-semibold text-[#1E3452]">
                        {row.sld}
                      </td>
                      <td className="py-3 px-4 font-medium text-[#1E3452]">
                        {row.price}
                      </td>
                      <td className="py-3 pl-4 text-[#4A5B7F]">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="m-0 mt-4 text-xs font-medium text-[#6B7E9F]">
              *Harga sudah termasuk PPN
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {DOMAIN_PREMIUM_DATA.limitedSection.shortCharCards.map((card) => {
              const waHref = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
                `Halo NamaHosting, saya tertarik membeli ${card.title} (${card.price}).`
              )}`;

              return (
                <div
                  key={card.title}
                  className="flex flex-col justify-between rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="m-0 font-display text-xl font-medium text-[#1E3452]">
                        {card.title}
                      </h3>

                      {card.infoTooltip && (
                        <div className="group/tooltip relative shrink-0">
                          <button
                            type="button"
                            aria-label={card.infoTooltip}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#F7F8FA] text-[#4B5563] transition-colors hover:border-[#D91F26] hover:bg-[#FEF2F2] hover:text-[#D91F26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91F26] cursor-help"
                          >
                            <HelpCircleIcon className="h-4 w-4" />
                          </button>

                          <div
                            role="tooltip"
                            className="pointer-events-none absolute right-0 bottom-full mb-2 z-20 w-max max-w-[220px] rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#111827] shadow-lg opacity-0 invisible transition-all duration-150 group-hover/tooltip:opacity-100 group-hover/tooltip:visible group-focus-within/tooltip:opacity-100 group-focus-within/tooltip:visible"
                          >
                            {card.infoTooltip}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="mt-4 font-display text-3xl font-semibold text-[#1E3452]">
                      {card.price}
                    </div>
                    <span className="text-xs text-[#6B7E9F]">{card.period}</span>
                  </div>
                  <div className="mt-5 border-t border-[#E3E9F4] pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="m-0 font-mono text-xs text-[#6B7E9F]">
                      {card.example}
                    </p>
                    <Button href={waHref} variant="primary" size="sm">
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
        ppnText="Harga yang tercantum sudah termasuk PPN untuk paket domain premium."
      />
    </>
  );
}

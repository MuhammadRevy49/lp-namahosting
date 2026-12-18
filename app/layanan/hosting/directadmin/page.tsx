import type { Metadata } from "next";
import { HOSTING_DIRECTADMIN_DATA } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { ShoppingCartIcon } from "@/components/ui/Icons";
import { ServicePageHeader } from "@/components/sections/services/ServicePageHeader";
import { AdvantagesGrid } from "@/components/sections/services/AdvantagesGrid";
import { RegistrationGuide } from "@/components/sections/services/RegistrationGuide";

export const metadata: Metadata = {
  title: "Hosting DirectAdmin – NamaHosting",
  description: HOSTING_DIRECTADMIN_DATA.description,
};

export default function HostingDirectAdminPage() {
  const plan = HOSTING_DIRECTADMIN_DATA.plans[0];
  const waHref = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
    `Halo NamaHosting, saya tertarik memesan paket Hosting DirectAdmin ${plan.name} (${plan.monthlyPrice}/bulan).`
  )}`;

  return (
    <>
      <ServicePageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Layanan", href: "/#layanan" },
          { label: "Web Hosting" },
          { label: "DirectAdmin" },
        ]}
        eyebrow="WEB HOSTING"
        title={HOSTING_DIRECTADMIN_DATA.title}
        description={HOSTING_DIRECTADMIN_DATA.description}
      />

      <section className="py-12 lg:py-16">
        <Container>
          <SectionHeader
            eyebrow="PAKET HOSTING"
            title="Pilih Paket Hosting DirectAdmin"
            className="mb-8"
          />

          <div className="w-full rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4 flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="m-0 font-display text-2xl sm:text-3xl font-medium text-[#1E3452]">
                    {plan.name}
                  </h3>
                  {plan.featured && (
                    <span className="rounded-full bg-[#FDEBEC] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#D91F26]">
                      Populer
                    </span>
                  )}
                </div>

                <div className="mt-4 pb-5 border-b border-[#E3E9F4]">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-3xl sm:text-4xl font-semibold text-[#1E3452]">
                      {plan.monthlyPrice}
                    </span>
                    <span className="text-sm text-[#6B7E9F]">/ bulan</span>
                  </div>
                  <p className="m-0 mt-1 text-xs font-medium text-[#6B7E9F]">
                    {plan.annualPrice}
                  </p>
                </div>

                <ul className="my-5 flex flex-col gap-2.5 text-sm text-[#4A5B7F]">
                  {plan.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D91F26] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  href={waHref}
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  <ShoppingCartIcon className="h-4 w-4 shrink-0" />
                  <span>Beli Sekarang</span>
                </Button>
              </div>

              <div className="lg:col-span-8 rounded-[16px] border border-[#E3E9F4] bg-[#F9FBFE] p-5 sm:p-6">
                <span className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26] mb-4">
                  Benefit Detail
                </span>
                <ul className="m-0 p-0 list-none grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-3 text-sm text-[#4A5B7F]">
                  {plan.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#6B7E9F] shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <AdvantagesGrid
        eyebrow="KEUNGGULAN"
        title="Kelebihannya?"
        items={HOSTING_DIRECTADMIN_DATA.advantages}
        columns={4}
      />

      <RegistrationGuide
        includeEmailMethod
        officeBlock="Paskal Hyper Square Blok C39-41"
        ppnText="Harga yang tercantum belum termasuk PPN."
      />
    </>
  );
}

import type { Metadata } from "next";
import { HOSTING_CPANEL_DATA } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServicePageHeader } from "@/components/sections/services/ServicePageHeader";
import { HostingPlanCard } from "@/components/sections/services/HostingPlanCard";
import { AdvantagesGrid } from "@/components/sections/services/AdvantagesGrid";
import { RegistrationGuide } from "@/components/sections/services/RegistrationGuide";

export const metadata: Metadata = {
  title: "Hosting cPanel – NamaHosting",
  description: HOSTING_CPANEL_DATA.description,
};

export default function HostingCpanelPage() {
  return (
    <>
      <ServicePageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Layanan", href: "/#layanan" },
          { label: "Web Hosting" },
          { label: "cPanel" },
        ]}
        eyebrow="WEB HOSTING"
        title={HOSTING_CPANEL_DATA.title}
        description={HOSTING_CPANEL_DATA.description}
      />

      <section className="py-12 lg:py-16">
        <Container>
          <SectionHeader
            eyebrow="PAKET HOSTING"
            title="Pilih Paket Hosting cPanel"
            className="mb-8"
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 items-start">
            {HOSTING_CPANEL_DATA.plans.map((plan) => (
              <HostingPlanCard key={plan.id} plan={plan} />
            ))}
          </div>
        </Container>
      </section>

      <AdvantagesGrid
        eyebrow="KEUNGGULAN"
        title="Apa Kelebihannya?"
        items={HOSTING_CPANEL_DATA.advantages}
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

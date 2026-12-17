import type { Metadata } from "next";
import { RESELLER_DIRECTADMIN_DATA } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServicePageHeader } from "@/components/sections/services/ServicePageHeader";
import { PlanSpecCard } from "@/components/sections/services/PlanSpecCard";
import { AdvantagesGrid } from "@/components/sections/services/AdvantagesGrid";

export const metadata: Metadata = {
  title: "Reseller Hosting DirectAdmin – NamaHosting",
  description: RESELLER_DIRECTADMIN_DATA.description,
};

export default function ResellerDirectAdminPage() {
  return (
    <>
      <ServicePageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Layanan", href: "/#layanan" },
          { label: "Reseller" },
          { label: "DirectAdmin" },
        ]}
        eyebrow="RESELLER HOSTING"
        title={RESELLER_DIRECTADMIN_DATA.title}
        subtitle={RESELLER_DIRECTADMIN_DATA.subtitle}
        description={RESELLER_DIRECTADMIN_DATA.description}
      />

      <section className="py-12 lg:py-16">
        <Container>
          <SectionHeader
            eyebrow="PAKET RESELLER"
            title="Pilih Paket Reseller Hosting DirectAdmin"
            className="mb-8"
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {RESELLER_DIRECTADMIN_DATA.plans.map((plan) => (
              <PlanSpecCard
                key={plan.id}
                name={plan.name}
                monthlyPrice={plan.monthlyPrice}
                annualPrice={plan.annualPrice}
                specs={plan.specs}
                featured={plan.featured}
                orderSubject="Reseller Hosting DirectAdmin"
              />
            ))}
          </div>
        </Container>
      </section>

      <AdvantagesGrid
        eyebrow="KEUNGGULAN"
        title="Kenapa Harus Memilih Kami?"
        items={RESELLER_DIRECTADMIN_DATA.advantages}
        columns={5}
      />
    </>
  );
}

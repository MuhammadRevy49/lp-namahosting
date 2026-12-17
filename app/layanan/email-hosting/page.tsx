import type { Metadata } from "next";
import { EMAIL_HOSTING_DATA } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServicePageHeader } from "@/components/sections/services/ServicePageHeader";
import { PlanSpecCard } from "@/components/sections/services/PlanSpecCard";

export const metadata: Metadata = {
  title: "Hosting E-mail – NamaHosting",
  description: EMAIL_HOSTING_DATA.description,
};

export default function EmailHostingPage() {
  return (
    <>
      <ServicePageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Layanan", href: "/#layanan" },
          { label: "Email Hosting" },
        ]}
        eyebrow="EMAIL BISNIS"
        title={EMAIL_HOSTING_DATA.title}
        description={EMAIL_HOSTING_DATA.description}
      />

      <section className="py-12 lg:py-16">
        <Container>
          <SectionHeader
            eyebrow="PAKET EMAIL"
            title="Pilih Paket Hosting E-mail"
            className="mb-8"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {EMAIL_HOSTING_DATA.plans.map((plan) => (
              <PlanSpecCard
                key={plan.id}
                name={plan.name}
                monthlyPrice={plan.monthlyPrice}
                specs={plan.specs}
                orderSubject="Hosting E-mail"
                specColumns={2}
                buttonVariant="primary"
              />
            ))}
          </div>

          <div className="mt-8 rounded-[20px] border border-[#E3E9F4] bg-white p-6 text-sm leading-relaxed text-[#4A5B7F]">
            <p className="m-0">{EMAIL_HOSTING_DATA.footnote}</p>
            <div className="mt-4 border-t border-[#E3E9F4] pt-4">
              <strong className="text-[#1E3452]">Fasilitas Tambahan:</strong>{" "}
              {EMAIL_HOSTING_DATA.extraFacility}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

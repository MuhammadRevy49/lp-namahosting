import type { Metadata } from "next";
import { DOMAIN_REGULER_DATA } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServicePageHeader } from "@/components/sections/services/ServicePageHeader";
import { DomainCheckerBox } from "@/components/sections/services/DomainCheckerBox";
import { DomainRegulerCards } from "@/components/sections/services/DomainRegulerCards";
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

          <DomainRegulerCards cards={DOMAIN_REGULER_DATA.cards} />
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

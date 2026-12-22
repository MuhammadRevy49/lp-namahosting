import type { Metadata } from "next";
import { TUTORIAL_ITEMS } from "@/data/bantuan";
import { Container } from "@/components/ui/Container";
import { ServicePageHeader } from "@/components/sections/services/ServicePageHeader";
import { TutorialAccordion } from "@/components/sections/bantuan/TutorialAccordion";

export const metadata: Metadata = {
  title: "Tutorial – NamaHosting",
  description:
    "Kumpulan panduan tutorial pengelolaan email, domain, cPanel, AutoSSL, WordPress, dan upload Laravel di layanan NamaHosting.",
};

export default function TutorialPage() {
  return (
    <>
      <ServicePageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Bantuan" },
          { label: "Tutorial" },
        ]}
        eyebrow="BANTUAN"
        title="Tutorial"
        description="Kumpulan panduan langkah demi langkah pengelolaan email, domain, cPanel, AutoSSL, WordPress, dan Laravel di layanan NamaHosting."
      />

      <section className="py-12 lg:py-16">
        <Container>
          <TutorialAccordion items={TUTORIAL_ITEMS} />
        </Container>
      </section>
    </>
  );
}

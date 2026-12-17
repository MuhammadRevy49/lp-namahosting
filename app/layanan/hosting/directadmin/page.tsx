import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ServicePageHeader } from "@/components/sections/services/ServicePageHeader";
import { RegistrationGuide } from "@/components/sections/services/RegistrationGuide";

export const metadata: Metadata = {
  title: "Hosting DirectAdmin – NamaHosting",
  description:
    "Layanan web hosting ringan, cepat, dan efisien dengan panel kontrol DirectAdmin.",
};

export default function HostingDirectAdminPage() {
  const waHref = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
    "Halo NamaHosting, saya ingin menanyakan detail paket Hosting DirectAdmin."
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
        title="Hosting DirectAdmin"
        description="Web hosting ringan, cepat, dan efisien menggunakan DirectAdmin sebagai control panel untuk mengelola website dan email bisnis Anda."
      />

      <section className="py-12 lg:py-16">
        <Container>
          <div className="rounded-[20px] border border-[#E3E9F4] bg-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
                Informasi Paket
              </span>
              <h2 className="m-0 mt-2 font-display text-2xl sm:text-3xl font-medium text-[#1E3452]">
                Konsultasikan Kebutuhan Hosting DirectAdmin Anda
              </h2>
              <p className="m-0 mt-3 text-sm sm:text-base leading-relaxed text-[#4A5B7F]">
                Hubungi tim Customer Service kami untuk mendapatkan daftar paket,
                spesifikasi resource, serta penawaran terbaru untuk Hosting
                DirectAdmin sesuai kebutuhan website Anda.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Button href={waHref} variant="primary" size="md">
                Hubungi via WhatsApp
              </Button>
              <Button href="/layanan/hosting/cpanel" variant="outline" size="md">
                Lihat Hosting cPanel
              </Button>
            </div>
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

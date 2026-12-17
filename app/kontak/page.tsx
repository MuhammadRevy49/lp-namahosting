import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icons";
import { ServicePageHeader } from "@/components/sections/services/ServicePageHeader";

export const metadata: Metadata = {
  title: "Kontak – NamaHosting",
  description:
    "Hubungi Customer Service, Helpdesk 24 jam, dukungan teknis, atau kunjungi kantor NamaHosting di Paskal Hyper Square Bandung.",
};

const EMAIL_CHANNELS = [
  { label: "Namahosting Info", email: "info@namahosting.id" },
  { label: "Namahosting Technical support", email: "support@namahosting.id" },
  {
    label: "Namahosting Financial Representative",
    email: "finance@namahosting.id",
  },
];

export default function KontakPage() {
  return (
    <>
      <ServicePageHeader
        breadcrumbs={[{ label: "Beranda", href: "/" }, { label: "Kontak" }]}
        eyebrow="HUBUNGI KAMI"
        title="Kontak NamaHosting"
        description="Tim Customer Service dan Technical Support kami siap membantu kebutuhan domain, hosting, VPS, maupun colocation Anda."
      />

      <section className="py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Alamat Kantor */}
            <div className="rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#FDEBEC] text-[#D91F26]">
                <MapPinIcon className="h-5 w-5" />
              </div>
              <h2 className="m-0 mt-4 font-display text-2xl font-medium text-[#1E3452]">
                {SITE_CONFIG.domain}
              </h2>
              <p className="m-0 mt-3 text-sm sm:text-base leading-relaxed text-[#4A5B7F]">
                Paskal Hyper Square Blok C No. 39-40,
                <br />
                Jl. H. O. S. Tjokroaminoto (Pasirkaliki) No. 25-27
                <br />
                Bandung 40181 - Indonesia
              </p>
            </div>

            {/* Telepon */}
            <div className="rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#FDEBEC] text-[#D91F26]">
                <PhoneIcon className="h-5 w-5" />
              </div>
              <h2 className="m-0 mt-4 font-display text-2xl font-medium text-[#1E3452]">
                Layanan Telepon
              </h2>
              <dl className="m-0 mt-4 flex flex-col gap-3 text-sm sm:text-base">
                <div className="rounded-[12px] border border-[#E3E9F4] bg-[#F5F8FD] px-4 py-3">
                  <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6B7E9F]">
                    Customer Service
                  </dt>
                  <dd className="m-0 mt-1 font-medium text-[#1E3452]">
                    <a
                      href="tel:+622286062955"
                      className="hover:text-[#D91F26] transition-colors"
                    >
                      +62(22) 8606 2955
                    </a>{" "}
                    /{" "}
                    <a
                      href="tel:+622230501122"
                      className="hover:text-[#D91F26] transition-colors"
                    >
                      +62(22) 3050 1122
                    </a>
                  </dd>
                </div>

                <div className="rounded-[12px] border border-[#E3E9F4] bg-[#F5F8FD] px-4 py-3">
                  <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6B7E9F]">
                    Helpdesk (24 Jam)
                  </dt>
                  <dd className="m-0 mt-1 font-medium text-[#1E3452]">
                    <a
                      href="tel:+622286061100"
                      className="hover:text-[#D91F26] transition-colors"
                    >
                      +62(22) 8606 1100
                    </a>{" "}
                    /{" "}
                    <a
                      href="tel:+622230501122"
                      className="hover:text-[#D91F26] transition-colors"
                    >
                      +62(22) 3050 1122
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Email Resmi */}
            <div className="rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#FDEBEC] text-[#D91F26]">
                <MailIcon className="h-5 w-5" />
              </div>
              <h2 className="m-0 mt-4 font-display text-2xl font-medium text-[#1E3452]">
                Alamat E-mail
              </h2>
              <dl className="m-0 mt-4 flex flex-col gap-3 text-sm sm:text-base">
                {EMAIL_CHANNELS.map((item) => (
                  <div
                    key={item.email}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-[12px] border border-[#E3E9F4] bg-[#F5F8FD] px-4 py-3"
                  >
                    <dt className="text-[#4A5B7F]">{item.label}</dt>
                    <dd className="m-0 font-mono text-sm font-semibold text-[#1E3452]">
                      <a
                        href={`mailto:${item.email}`}
                        className="text-[#D91F26] hover:underline"
                      >
                        {item.email}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Online Support & Sosial Media */}
            <div className="flex flex-col justify-between rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
                  Online Support
                </span>
                <h2 className="m-0 mt-2 font-display text-2xl font-medium text-[#1E3452]">
                  WhatsApp &amp; Sosial Media
                </h2>
                <dl className="m-0 mt-4 flex flex-col gap-3 text-sm sm:text-base">
                  <div className="flex items-center justify-between gap-3 rounded-[12px] border border-[#E3E9F4] bg-[#F5F8FD] px-4 py-3">
                    <dt className="text-[#4A5B7F]">Online Support Whatsapp</dt>
                    <dd className="m-0 font-mono font-semibold text-[#1E3452]">
                      <a
                        href={SITE_CONFIG.contact.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#D91F26] hover:underline"
                      >
                        0819691122
                      </a>
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-[12px] border border-[#E3E9F4] bg-[#F5F8FD] px-4 py-3">
                    <dt className="text-[#4A5B7F]">Instagram</dt>
                    <dd className="m-0 font-mono font-semibold text-[#1E3452]">
                      <a
                        href="https://instagram.com/namahosting"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#D91F26] hover:underline"
                      >
                        @namahosting
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6">
                <Button
                  href={SITE_CONFIG.contact.whatsappUrl}
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  Chat Online Support via WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

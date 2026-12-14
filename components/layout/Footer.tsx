import Image from "next/image";
import Link from "next/link";
import { FOOTER_COLUMNS } from "@/data/navigation";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icons";

export function Footer() {
  return (
    <footer className="bg-[#14243D] text-[#9FB0D3] border-t border-white/10">
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand, Accreditation & Address */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <Link href="/" className="inline-block w-fit">
              <Image
                src={SITE_CONFIG.logoLight}
                alt={`${SITE_CONFIG.brand} logo`}
                width={176}
                height={42}
                className="h-9 w-auto object-contain"
              />
            </Link>

            <p className="text-sm leading-relaxed text-[#C9D4EE] max-w-sm">
              {SITE_CONFIG.tagline} Dikelola oleh{" "}
              <span className="font-semibold text-white">
                {SITE_CONFIG.company}
              </span>{" "}
              dengan infrastruktur data center sendiri.
            </p>

            {/* Accreditation Badge */}
            <div className="inline-flex w-fit items-center gap-3 rounded-xl bg-white/95 px-3.5 py-2.5 shadow-sm">
              <Image
                src={SITE_CONFIG.accreditationImage}
                alt={SITE_CONFIG.accreditationAlt}
                width={160}
                height={48}
                className="h-10 w-auto object-contain"
              />
            </div>

            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#9FB0D3] max-w-sm">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B70]" />
              <span>{SITE_CONFIG.address}</span>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-3">
                <h3 className="text-sm font-bold tracking-wide text-white uppercase">
                  {col.title}
                </h3>
                <ul className="flex flex-col gap-2 text-sm">
                  {col.links.map((link) => {
                    const isExternal = link.href.startsWith("http");
                    return (
                      <li key={link.label}>
                        {isExternal ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#9FB0D3] hover:text-white transition-colors"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link
                            href={link.href}
                            className="text-[#9FB0D3] hover:text-white transition-colors"
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact & Support Box */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-sm font-bold tracking-wide text-white uppercase">
              Hubungi Kami
            </h3>
            <div className="rounded-2xl border border-white/10 bg-[#1A2F4F]/70 p-5 flex flex-col gap-3.5 text-sm">
              <p className="text-xs font-medium text-[#C9D4EE]">
                Butuh Bantuan? Tim teknis kami siap membantu 24×7.
              </p>

              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="flex items-center gap-2.5 text-white hover:text-[#FF6B70] transition-colors font-medium"
              >
                <MailIcon className="h-4 w-4 shrink-0 text-[#FF6B70]" />
                <span>{SITE_CONFIG.contact.email}</span>
              </a>

              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white hover:text-[#FF6B70] transition-colors font-medium"
              >
                <PhoneIcon className="h-4 w-4 shrink-0 text-[#FF6B70]" />
                <span>WA: {SITE_CONFIG.contact.whatsappDisplay}</span>
              </a>

              <div className="border-t border-white/10 pt-3 flex flex-col gap-1 text-xs text-[#C9D4EE]">
                {SITE_CONFIG.contact.phones.map((phone) => (
                  <span key={phone}>{phone}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 bg-[#101D32]">
        <Container className="py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8FA2C7]">
          <p className="text-center sm:text-left">{SITE_CONFIG.copyright}</p>
          <div className="flex items-center gap-4">
            <Link
              href="/aturan/syarat-dan-ketentuan"
              className="hover:text-white transition-colors"
            >
              Syarat &amp; Ketentuan
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/aturan/regulasi"
              className="hover:text-white transition-colors"
            >
              Regulasi
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}

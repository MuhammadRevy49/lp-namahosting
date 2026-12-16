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
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/" className="inline-block w-fit">
                <Image
                  src={SITE_CONFIG.logoLight}
                  alt={`${SITE_CONFIG.brand} logo`}
                  width={176}
                  height={42}
                  className="h-9 w-auto object-contain"
                />
              </Link>
              <Image
                src={SITE_CONFIG.accreditationImage}
                alt={SITE_CONFIG.accreditationAlt}
                width={140}
                height={42}
                className="h-9 w-auto object-contain"
              />
            </div>

            <p className="text-sm leading-relaxed text-[#C9D4EE] max-w-sm">
              {SITE_CONFIG.tagline} Dikelola oleh{" "}
              <span className="font-semibold text-white">
                {SITE_CONFIG.company}
              </span>{" "}
              dengan infrastruktur data center sendiri.
            </p>

            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#9FB0D3] max-w-sm">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B70]" />
              <span>{SITE_CONFIG.address}</span>
            </div>
          </div>

          {/* Navigation Columns (Bantuan & Aturan) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-3">
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-white">
                  {col.title}
                </h3>
                <ul className="flex flex-col gap-2.5 text-sm">
                  {col.links.map((link) => {
                    if (link.children && link.children.length > 0) {
                      return (
                        <li key={link.label} className="flex flex-col gap-1.5">
                          <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#C9D4EE]">
                            {link.label}
                          </span>
                          <ul className="flex flex-col gap-1.5 pl-3 border-l border-white/15">
                            {link.children.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  className="text-[#9FB0D3] hover:text-white transition-colors"
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </li>
                      );
                    }

                    const href = link.href ?? "#";
                    const isExternal = href.startsWith("http");
                    return (
                      <li key={link.label}>
                        {isExternal ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#9FB0D3] hover:text-white transition-colors"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link
                            href={href}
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

          {/* Contact & Support */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-white">
              Hubungi Kami
            </h3>
            <div className="flex flex-col gap-3 text-sm">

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

              <div className="border-t border-white/10 pt-3 flex flex-col gap-1 font-mono text-xs tabular-nums text-[#C9D4EE]">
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
        <Container className="py-5 flex items-center justify-center text-xs text-[#8FA2C7]">
          <p className="text-center">{SITE_CONFIG.copyright}</p>
        </Container>
      </div>
    </footer>
  );
}

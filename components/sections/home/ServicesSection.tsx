import Link from "next/link";
import { SERVICES_DATA, type ServiceItem } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  ArrowRightIcon,
  GlobeIcon,
  LayersIcon,
  MailIcon,
  ServerIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "@/components/ui/Icons";

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  switch (icon) {
    case "server":
      return <ServerIcon />;
    case "globe":
      return <GlobeIcon />;
    case "layers":
      return <LayersIcon />;
    case "users":
      return <UsersIcon />;
    case "mail":
      return <MailIcon />;
    case "shield":
      return <ShieldCheckIcon />;
  }
}

const SERVICE_BUTTON_CLASS =
  "inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-[#D91F26]/20 bg-[#FDEBEC]/70 px-3 py-2.5 text-center text-xs font-semibold text-[#D91F26] transition-all duration-200 hover:border-[#D91F26] hover:bg-[#D91F26] hover:text-white";

function ServiceActionLink({
  href,
  label,
  fullWidth = false,
}: {
  href: string;
  label: string;
  fullWidth?: boolean;
}) {
  const className = `${SERVICE_BUTTON_CLASS} ${fullWidth ? "w-full" : ""}`;

  if (href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        <span>{label}</span>
        {fullWidth && <ArrowRightIcon className="h-3.5 w-3.5 shrink-0" />}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      <span>{label}</span>
      {fullWidth && <ArrowRightIcon className="h-3.5 w-3.5 shrink-0" />}
    </Link>
  );
}

export function ServicesSection() {
  return (
    <section id="layanan" className="pt-8 pb-12 lg:pt-10 lg:pb-16">
      <Container>
        <SectionHeader
          eyebrow="LAYANAN KAMI"
          title="Solusi Lengkap untuk Bisnis Anda"
          className="max-w-[620px] mb-10"
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col gap-3 rounded-[20px] border border-[#E3E9F4] bg-white p-7 transition-all duration-200 hover:shadow-xl hover:shadow-[#1E3452]/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#FDEBEC] text-[#D91F26] transition-transform duration-200 group-hover:scale-105">
                <ServiceIcon icon={service.icon} />
              </div>

              <h3 className="m-0 mt-1 font-display text-xl md:text-2xl font-medium leading-[1.3] tracking-[-0.015em] text-[#1E3452]">
                {service.title}
              </h3>

              <p className="m-0 max-w-2xl font-sans text-sm md:text-base font-normal leading-relaxed text-[#4A5B7F]">
                {service.description}
              </p>

              <div className="mt-auto pt-4">
                <span className="block font-sans text-[13px] text-[#4A5B7F]">
                  {service.priceLabel}
                </span>
                <div className="font-mono text-2xl font-medium tabular-nums tracking-tight text-[#1E3452]">
                  {service.price}
                  {service.priceSuffix && (
                    <span className="text-sm font-normal text-[#4A5B7F]">
                      {service.priceSuffix}
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-2">
                {service.subLinks && service.subLinks.length > 0 ? (
                  <div className="grid grid-cols-2 gap-2.5">
                    {service.subLinks.map((sub) => (
                      <ServiceActionLink
                        key={sub.href}
                        href={sub.href}
                        label={sub.label}
                      />
                    ))}
                  </div>
                ) : (
                  <ServiceActionLink
                    href={service.href}
                    label={service.ctaLabel}
                    fullWidth
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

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

export function ServicesSection() {
  return (
    <section id="layanan" className="pt-20 pb-8 lg:pt-24">
      <Container>
        <SectionHeader
          eyebrow="LAYANAN KAMI"
          title="Semua yang Anda butuhkan untuk go online"
          className="max-w-[620px] mb-10"
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_DATA.map((service) => {
            const isExternal = service.href.startsWith("http");

            return (
              <div
                key={service.id}
                className="group flex flex-col gap-3 rounded-[20px] border border-[#E3E9F4] bg-white p-7 transition-all duration-200 hover:border-[#D91F26] hover:shadow-lg hover:shadow-[#1E3452]/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#FDEBEC] text-[#D91F26] transition-transform duration-200 group-hover:scale-105">
                  <ServiceIcon icon={service.icon} />
                </div>

                <h3 className="m-0 mt-1 text-[22px] font-bold text-[#1E3452]">
                  {service.title}
                </h3>

                <p className="m-0 text-[15px] leading-[1.6] text-[#4A5B7F]">
                  {service.description}
                </p>

                <div className="mt-auto pt-4">
                  <span className="block text-[13px] text-[#4A5B7F]">
                    {service.priceLabel}
                  </span>
                  <div className="text-[26px] font-extrabold text-[#1E3452]">
                    {service.price}
                    {service.priceSuffix && (
                      <span className="text-[15px] font-semibold text-[#4A5B7F]">
                        {service.priceSuffix}
                      </span>
                    )}
                  </div>
                </div>

                {isExternal ? (
                  <a
                    href={service.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-[#D91F26] transition-all group-hover:gap-2.5"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </a>
                ) : (
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 font-bold text-[#D91F26] transition-all group-hover:gap-2.5"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

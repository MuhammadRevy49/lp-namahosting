import Link from "next/link";
import { Container } from "@/components/ui/Container";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface ServicePageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  subtitle?: string;
  description: string;
}

export function ServicePageHeader({
  breadcrumbs,
  eyebrow = "LAYANAN KAMI",
  title,
  subtitle,
  description,
}: ServicePageHeaderProps) {
  return (
    <section className="mt-[76px] border-b border-[#E3E9F4] bg-white py-12 lg:py-16">
      <Container>
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#6B7E9F]"
        >
          {breadcrumbs.map((item, idx) => (
            <span key={`${item.label}-${idx}`} className="flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">/</span>}
              {item.href ? (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-[#D91F26]"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-[#1E3452]">{item.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="max-w-3xl">
          <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#D91F26]">
            {eyebrow}
          </span>
          <h1 className="m-0 mt-2.5 font-display text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.15] tracking-[-0.025em] text-[#1E3452]">
            {title}
          </h1>
          {subtitle && (
            <p className="m-0 mt-3 font-display text-lg sm:text-xl font-medium text-[#D91F26]">
              {subtitle}
            </p>
          )}
          <p className="m-0 mt-4 font-sans text-base leading-relaxed text-[#4A5B7F]">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
}

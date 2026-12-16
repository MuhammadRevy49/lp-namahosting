import { CTA_DATA } from "@/data/home";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function CtaSection() {
  return (
    <section className="bg-[#1E3452] text-white">
      <Container className="py-14 lg:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="m-0 mb-2.5 font-display text-3xl md:text-4xl font-medium leading-[1.15] tracking-[-0.025em]">
            {CTA_DATA.title}
          </h2>
          <p className="m-0 font-sans text-base font-normal leading-relaxed text-[#C9D4EE]">
            {CTA_DATA.description}
          </p>
        </div>

        <Button
          href={SITE_CONFIG.contact.whatsappUrl}
          variant="primary"
          size="lg"
          className="shrink-0"
        >
          {CTA_DATA.ctaLabel}
        </Button>
      </Container>
    </section>
  );
}

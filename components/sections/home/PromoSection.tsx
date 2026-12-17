import { PROMO_DATA } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function PromoSection() {
  return (
    <section id="promo" className="pb-20 lg:pb-24">
      <Container>
        <h2 className="m-0 mb-8 font-display text-3xl md:text-4xl font-medium leading-[1.15] tracking-[-0.025em] text-[#1E3452]">
          Promo terbaru
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {PROMO_DATA.map((promo) => {
            const isRed = promo.variant === "red";
            return (
              <div
                key={promo.id}
                className={`flex flex-col items-start gap-4 rounded-[24px] p-8 sm:p-10 text-white ${
                  isRed ? "bg-[#D91F26]" : "bg-[#1E3452]"
                }`}
              >
                <span
                  className={`rounded-full px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-[0.12em] ${
                    isRed
                      ? "bg-[#1E3452] text-white"
                      : "bg-[#D91F26] text-white"
                  }`}
                >
                  {promo.badge}
                </span>

                <h3 className="m-0 font-display text-xl md:text-2xl font-medium leading-[1.3] tracking-[-0.015em]">
                  {promo.title}
                </h3>

                <p
                  className={`m-0 max-w-2xl font-sans text-sm md:text-base font-normal leading-relaxed ${
                    isRed ? "text-[#FFE3E4]" : "text-[#C9D4EE]"
                  }`}
                >
                  {promo.description}
                </p>

                <div className="mt-2">
                  <Button
                    href={promo.href}
                    variant={isRed ? "secondary" : "primary"}
                    size="md"
                  >
                    {promo.ctaLabel}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

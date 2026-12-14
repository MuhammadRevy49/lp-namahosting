import { PROMO_DATA } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function PromoSection() {
  return (
    <section id="promo" className="pb-20 lg:pb-24">
      <Container>
        <h2 className="m-0 mb-8 text-3xl font-extrabold tracking-tight text-[#1E3452] md:text-[40px]">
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
                  className={`rounded-full px-3.5 py-1 text-xs font-bold ${
                    isRed
                      ? "bg-[#1E3452] text-white"
                      : "bg-[#D91F26] text-white"
                  }`}
                >
                  {promo.badge}
                </span>

                <h3 className="m-0 text-2xl sm:text-[30px] font-extrabold leading-tight">
                  {promo.title}
                </h3>

                <p
                  className={`m-0 text-[15px] leading-[1.65] ${
                    isRed ? "text-[#FFE3E4]" : "text-[#C9D4EE]"
                  }`}
                >
                  {promo.description}
                </p>

                <div className="mt-2">
                  <Button
                    href={promo.href}
                    variant={isRed ? "white" : "primary"}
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

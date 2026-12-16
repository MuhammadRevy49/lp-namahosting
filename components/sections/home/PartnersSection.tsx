import Image from "next/image";
import { PARTNERS_DATA } from "@/data/home";
import { Container } from "@/components/ui/Container";

export function PartnersSection() {
  const repeatedPartners = [...PARTNERS_DATA, ...PARTNERS_DATA];

  return (
    <section
      aria-label="Mitra Teknologi dan Infrastruktur"
      className="border-y border-[#E3E9F4] bg-white py-8"
    >
      <Container>
        <div className="partners-marquee relative overflow-hidden">
          {/* Left & Right Fade Gradients */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-24 bg-gradient-to-r from-white to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-24 bg-gradient-to-l from-white to-transparent"
          />

          <div className="partners-marquee-track flex w-max items-center">
            {repeatedPartners.map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex shrink-0 items-center justify-center pr-10 sm:pr-14 opacity-75 grayscale transition-all duration-200 hover:opacity-100 hover:grayscale-0"
              >
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={120}
                  height={40}
                  className="h-7 sm:h-8 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

import Image from "next/image";
import { PARTNERS_DATA } from "@/data/home";
import { Container } from "@/components/ui/Container";

export function PartnersSection() {
  return (
    <section className="border-b border-[#E3E9F4] bg-white py-8">
      <Container>
        <div className="flex flex-col items-center gap-5">
          <p className="text-xs font-bold uppercase tracking-[1.2px] text-[#7D8CA8]">
            Mitra Teknologi &amp; Infrastruktur Resmi
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {PARTNERS_DATA.map((partner) => (
              <div
                key={partner.name}
                className="flex items-center justify-center opacity-75 grayscale transition-all duration-200 hover:opacity-100 hover:grayscale-0"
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

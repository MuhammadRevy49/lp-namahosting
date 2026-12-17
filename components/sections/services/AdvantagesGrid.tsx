import type { AdvantageCard } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface AdvantagesGridProps {
  eyebrow?: string;
  title: string;
  items: AdvantageCard[];
  columns?: 3 | 4 | 5;
}

export function AdvantagesGrid({
  eyebrow = "KEUNGGULAN",
  title,
  items,
  columns = 3,
}: AdvantagesGridProps) {
  const gridColsClass =
    columns === 4
      ? "md:grid-cols-2 lg:grid-cols-4"
      : columns === 5
      ? "md:grid-cols-2 lg:grid-cols-3"
      : "md:grid-cols-3";

  return (
    <section className="py-12 lg:py-16">
      <Container>
        <SectionHeader eyebrow={eyebrow} title={title} className="mb-8" />
        <div className={`grid grid-cols-1 gap-5 ${gridColsClass}`}>
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-7"
            >
              <h3 className="m-0 font-display text-lg sm:text-xl font-medium text-[#1E3452]">
                {item.title}
              </h3>
              <p className="m-0 mt-2.5 text-sm leading-relaxed text-[#4A5B7F]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
